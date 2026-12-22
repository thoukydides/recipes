# AGENTS.md

Personal recipe collection written in [cooklang](https://cooklang.org/). Every recipe is a single `.cook` file stored in one of two folders:

- `Savoury/` — savoury recipes
- `Sweet/` — sweet recipes / bakes

Everything else in this repo (docs, tooling under `bin/`) is GitHub repository support and out of scope for recipe work. Only create or edit `.cook` files in `Savoury/` and `Sweet/`.

## Content and privacy

This repo is public, and recipes are included in the [Cooklang Federation](https://recipes.cooklang.org/). Recipe content (metadata, method body, notes) should avoid inappropriate personal information — no home details, contact info, or sensitive remarks about people. Identifying an individual as a recipe source or author (e.g. `source: Mum`) is fine and encouraged.

## Tooling

`bin/check-metadata.ts` is a lint script for the whole collection. Run it from the repo root with:

```sh
npx tsx bin/check-metadata.ts
```

It recursively parses every `.cook` file and reports:

- **stdout** — the recipe count, tag usage counts across all recipes, then a summary of problems grouped by type (with counts) or `No problems found`.
- **stderr** — per-file problem detail: the file path, followed by an indented line for each problem.

Checks performed:

- `description`, `cuisine`, and `prep time`/`cook time` are present.
- Every recipe has an `image` URL **or** a local `.jpg`/`.png` file whose name matches the recipe (optionally with a step suffix, e.g. `2.jpg`); flags a recipe that has both, and stray image files that match no recipe.
- `source` is present, and `author` is present whenever `source` is.
- Tags: all in kebab-case; include the `cuisine` value, any `diet` values (lowercased), and the folder path components (`savoury`/`sweet`).
- No non-standard metadata fields are used.
- References to other recipes (`@./...`) resolve to existing `.cook` files.

Use it as a sanity check after bulk edits; the per-file stderr output is the quickest way to locate individual problems.

`cook doctor validate` (from the [cooklang CLI](https://cooklang.org/)) validates every `.cook` file for syntax errors and metadata warnings, and checks that references between recipes resolve. Run it from the repo root with:

```sh
cook doctor validate
```

Problems are printed per file (a `📄 <path>` header followed by each warning/error and a snippet of the offending line), then a `=== Recipe References ===` section (expect `✓ All recipe references are valid`) and a `=== Validation Summary ===` with the total scanned and the warning/error counts.

One warning is **expected and can be ignored** for every recipe that uses an item-count `yield` (e.g. `yield: 2%loaves`):

```
Warning: Unsupported value for key: 'yield'
  ╰▶  Expected 'number' but got 'string'
```

The `N%unit` form is what the [cooklang conventions](https://cooklang.org/docs/conventions/) document for `yield`, so this is a known tooling gap — do not change the value to silence it. **No other warnings or errors should appear**; if any do, they indicate a real problem introduced by recent edits (e.g. a non-standard metadata key or an unresolvable recipe reference).

## File naming

- One file per recipe: `<Recipe Name>.cook`, e.g. `Savoury/Bolognese.cook`.
- The filename is normally the recipe's display `title` verbatim, with punctuation stripped so it is filesystem-friendly (e.g. title `Ginger Shakin' Beef` → `Ginger Shakin Beef.cook`).
- Newer versions of an existing recipe may be kept side by side with a ` v1` / ` v2` suffix in the filename and title (e.g. `Kleftiko v2.cook`).

## File structure

Each file is YAML frontmatter between `---` delimiters, followed by the method body. Two hard rules observed in all 145 recipes:

- `title` is always the **first** field.
- `tags` is always the **last** field (a YAML block list).

The typical field order for new recipes:

```yaml
---
title: ...
description: ...
source: ...
author: ...
servings: N
image: ...
course: Main
locale: en_GB
prep time: 15m
cook time: 1h20m
difficulty: Easy
cuisine: Italian
diet: Vegetarian
tags:
- tag
- tag
---
```

Only include fields that apply (e.g. omit `cook time` for no-cook recipes, omit `diet` when not applicable). When in doubt, follow the order above; `locale`, `difficulty`, and `tags` are present in every recipe and should always be.

## Metadata fields

`description`, `source`, and `cuisine` are intended for **every** recipe. `description` is now present in all of them; backfilling `source` and `cuisine` on older recipes is still in progress. New or updated recipes should include all three.

| Field | Expected? | Format / allowed values |
|---|---|---|
| `title` | always | Display name. Usually identical to the filename (sans `.cook`). |
| `description` | every recipe | One-line summary of the dish. |
| `source` | every recipe | Where the recipe came from: a URL, a person (`Mum`), or a book title — optionally with ISBN in angle brackets: `Nigella Express <urn:isbn:9780701181840>`. See source expectations below. |
| `author` | where known | Name of the recipe's creator (person, brand, or e.g. `ChatGPT`). |
| `servings` | when applicable | Plain integer number of people served (e.g. `4`, `6`). |
| `yield` | alternative to `servings` | Use when the output is naturally counted as items or volume rather than people: `2%loaves`, `8%pancakes`, `10%chapatis`, `4%litres`. Prefer naming the output item over a bare integer. |
| `course` | almost always | Capitalised first letter: `Main`, `Dessert`, `Side`, `Starter`, `Bread`, `Breakfast`, `Seasoning`, `Condiment`, `Snack`. |
| `prep time` / `cook time` | almost always | `<N>m` or `<N>h<MM>m` — e.g. `15m`, `1h20m`, `5h15m`. Omit `cook time` for recipes with no cooking step (e.g. Tzatziki). |
| `locale` | always | `en_GB` (all recipes use this). |
| `difficulty` | always | `Easy`, `Medium`, or `Hard` (capitalised first letter). |
| `cuisine` | every recipe | Capitalised proper noun: `British`, `Greek`, `French`, `Indian`, … |
| `diet` | when applicable | `Vegetarian` is the only value currently used; add other values in the same capitalised style if needed. |
| `image` | optional | A public `http(s)://` URL to a photo of the dish (no local file references). Expected whenever `source` is a URL. |
| `tags` | always | YAML block list, **all lowercase**, kebab-case where multi-word (`main-course`, `side-dish`), in **alphabetical order**. Usually 3–6 tags. |

### Source and image expectations

- If `source` is a **URL**, an `image` URL (photo of the dish, usually from the source page) is normally expected as well.
- If `source` is a **book**, an ISBN in angle brackets — unless the book predates ISBNs — and `author` are normally expected.

### Tag conventions

Every recipe's tags include:

1. Its category tag matching the folder: `savoury` or `sweet`.
2. A course tag mirroring `course`: `main-course`, `dessert`, `side-dish`, `starter`, …
3. Its cuisine in lowercase (e.g. `greek`, `british`).
4. `vegetarian` whenever `diet: Vegetarian` is set. Any other `diet` values added later map to kebab-case tags the same way (e.g. `Gluten Free` → `gluten-free`).

If a recipe is strongly associated with multiple cuisines (e.g. both a region and a country), keep the primary one in `cuisine` and add the additional cuisine(s) as extra kebab-case tags — e.g. `cuisine: Indian` with tags `goan` and `indian` (as in Vindaloo).

Add further free-form tags for the dish type or key characteristic (`sauce`, `soup`, `cake`, `christmas`, `meat`, `seafood`, …).

## Body markup (cooklang)

The method is written as plain prose, one paragraph per step. Inline references use:

- **Ingredients**: `@name{quantity}`. Quantity formats in use:
  - number + unit separated by `%`: `@onions{2%large}`, `@butter{225%g}`, `@red wine{300%ml}`, `@salt{1%tsp}`
  - bare count for discrete items: `@eggs{4}`, `@cherry tomatoes{12}`
  - word quantities where a number is awkward: `@basil{bunch}`, `@chilli flakes{pinch}`, `@sugar{to taste}`, `@bacon rashers{as required}`
  - empty `{}` when no quantity applies: `@paprika{}`, `@Worcestershire sauce{}`
  - prefix with `?` for **optional** ingredients: `@?cream of tartar{0.125%tsp}`
  - reference another recipe by relative path: `@./Savoury/Baked Falafel{}`
  - a single-word item with no quantity may be referenced bare, without braces: `@salt`
- **Equipment**: `#name{}` — usually empty braces, or a size/variant instead of a quantity: `#baking tray{}`, `#20 cm cake tin{}`, `#silicone mats with macaron templates{}`. A single-word item with no size may be referenced bare: `#pan`.
- **Times in the method**: `~{N%unit}` with unit `minutes`, `hours`, or `seconds`: `~{30%minutes}`, `~{1%hour}`. **Named timers** (`~first rise{1%hour}`, `~slow cook low{7.5%hours}`) are used when their usage may overlap other steps (e.g. a syrup boiling while a cake bakes, or a rest soaking while another component is prepared). Prefer **unnamed** timers for strictly sequential steps.
- **Section headings** for multi-part recipes (components, fillings, variations): `= Section Name =`. They primarily group ingredients, so that when cooking the required items can be gathered and prepared as each section's step is performed.
- **Notes/tips**: a line beginning with `>` — serving suggestions, tips, or personal observations (e.g. `> Serve with spaghetti or other pasta.`).

### Style notes

- Units are free text after `%`: `g`, `kg`, `ml`, `tsp`, `tbsp`, `clove(s)`, `large`, `small`, `tin × 400 g`, etc.
- Temperatures are given in °C (e.g. `180°C`, fan vs conventional noted where relevant).
- No markdown formatting (`**`, `*`, backticks, links) is used in bodies — stick to the cooklang constructs above.
- Bullet lists (`-`) appear only in the frontmatter `tags` list, never in method bodies.
