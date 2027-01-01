// Thouky's Recipes
// Copyright © 2026-2027 Alexander Thoukydides

// Reorder recipe metadata fields and sort tags (use --check to only report)

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Directories containing recipes
const RECIPE_DIRS = ['Savoury', 'Sweet'];

// Preferred field order (unrecognised fields are placed immediately before tags)
const FIELD_ORDER = [
    'title', 'description', 'source', 'author', 'servings', 'yield', 'image', 'course',
    'locale', 'prep time', 'cook time', 'difficulty', 'cuisine', 'diet', 'tags'
];

// A top-level field together with any continuation lines
interface Field {
    key:    string;
    lines:  string[];
}

// Split front matter into fields, keeping values verbatim
function parseFields(lines: string[]): Field[] {
    return lines.reduce<Field[]>((fields, line) => {
        const key = /^([A-Za-z][^:]*):(?:\s|$)/.exec(line)?.[1];
        if (key !== undefined) return [...fields, { key, lines: [line] }];
        const last = fields.at(-1);
        if (!last) throw new Error(`Unexpected line before first field: ${line}`);
        return [...fields.slice(0, -1), { ...last, lines: [...last.lines, line] }];
    }, []);
}

// Position of a field in the preferred order
function rank({ key }: Field): number {
    const index = FIELD_ORDER.indexOf(key);
    return index < 0 ? FIELD_ORDER.indexOf('tags') - 0.5 : index;
}

// Sort the items of a block list of tags
function sortTags(field: Field): Field {
    if (field.key !== 'tags') return field;
    const [heading = '', ...items] = field.lines;
    if (heading.trim() !== 'tags:' || !items.every(item => /^\s*- /.test(item))) {
        throw new Error('Tags are not a simple block list');
    }
    return { ...field, lines: [heading, ...items.toSorted((a, b) => a.trim().localeCompare(b.trim(), 'en-GB'))] };
}

// Reorder the metadata of a recipe, leaving the body untouched
function sortRecipe(text: string): string {
    const match = /^---\n([\s\S]*?)\n---(?=\n|$)/.exec(text);
    if (!match) throw new Error('No front matter');
    const [frontMatter, yaml = ''] = match;
    const fields = parseFields(yaml.split('\n'));
    if (new Set(fields.map(f => f.key)).size !== fields.length) throw new Error('Duplicate field');
    const sorted = fields.toSorted((a, b) => rank(a) - rank(b)).map(sortTags);
    return `---\n${sorted.flatMap(f => f.lines).join('\n')}\n---${text.slice(frontMatter.length)}`;
}

// Process a single file, returning whether it needed to change
async function processFile(file: string, check: boolean): Promise<boolean> {
    try {
        const text = await readFile(file, 'utf-8');
        const sorted = sortRecipe(text);
        if (sorted === text) return false;
        if (!check) await writeFile(file, sorted);
        console.log(file);
        return true;
    } catch (cause) {
        throw new Error(`Failed to process ${file}`, { cause });
    }
}

// Process all recipes
const check = process.argv.includes('--check');
const files = (await Promise.all(RECIPE_DIRS.map(async dir =>
    (await readdir(dir)).filter(name => name.endsWith('.cook')).map(name => path.join(dir, name))
))).flat();
const changed = (await Promise.all(files.map(file => processFile(file, check)))).filter(Boolean).length;
console.log(`${changed} of ${files.length} recipes ${check ? 'need sorting' : 'sorted'}`);
if (check && changed) process.exitCode = 1;
