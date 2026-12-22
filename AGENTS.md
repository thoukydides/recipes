# AGENTS.md

Personal recipe collection written in [cooklang](https://cooklang.org/). Every recipe is a single `.cook` file stored in one of two folders:

- `Savoury/` — savoury recipes
- `Sweet/` — sweet recipes / bakes

Everything else in this repo (docs, tooling under `bin/`) is GitHub repository support and out of scope for recipe work. Only create or edit `.cook` files in `Savoury/` and `Sweet/`.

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

| Field | Required? | Format / allowed values |
|---|---|---|
| `title` | always | Display name. Usually identical to the filename (sans `.cook`). |
| `description` | common | One-line summary of the dish. |
| `source` | where known | Where the recipe came from: a URL, a person (`Mum`), or a book title — optionally with ISBN in angle brackets: `Nigella Express <urn:isbn:9780701181840>`. |
| `author` | where known | Name of the recipe's creator (person, brand, or e.g. `ChatGPT`). |
| `servings` | when applicable | Plain integer number of people served (e.g. `4`, `6`). |
| `yield` | alternative to `servings` | Use when the output is naturally counted as items or volume rather than people: `2%loaves`, `8%pancakes`, `12%scones`, `4%litres`. A plain integer is also acceptable. |
| `course` | almost always | Capitalised first letter: `Main`, `Dessert`, `Side`, `Starter`, `Bread`, `Breakfast`, `Seasoning`, `Condiment`, `Snack`. |
| `prep time` / `cook time` | almost always | `<N>m` or `<N>h<MM>m` — e.g. `15m`, `1h20m`, `5h15m`. Omit `cook time` for recipes with no cooking step (e.g. Tzatziki). |
| `locale` | always | `en_GB` (all recipes use this). |
| `difficulty` | always | `Easy`, `Medium`, or `Hard` (capitalised first letter). |
| `cuisine` | almost always | Capitalised proper noun: `British`, `Greek`, `French`, `Indian`, … |
| `diet` | when applicable | `Vegetarian` is the only value currently used; add other values in the same capitalised style if needed. |
| `image` | optional | A public `http(s)://` URL to a photo of the dish (no local file references). |
| `tags` | always | YAML block list, **all lowercase**, hyphenated where multi-word (`main-course`, `side-dish`). Usually 3–6 tags. |

### Tag conventions

Every recipe's tags include:

1. Its category tag matching the folder: `savoury` or `sweet`.
2. A course tag mirroring `course`: `main-course`, `dessert`, `side-dish`, `starter`, …
3. Its cuisine in lowercase (e.g. `greek`, `british`).
4. `vegetarian` whenever `diet: Vegetarian` is set.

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
- **Equipment**: `#name{}` — usually empty braces, or a size/variant instead of a quantity: `#baking tray{}`, `#20 cm cake tin{}`, `#silicone mats with macaron templates{}`.
- **Times in the method**: `~{N%unit}` with unit `minutes`, `hours`, or `seconds`: `~{30%minutes}`, `~{1%hour}`. Named timers are used for resting/fermenting steps: `~first rise{1%hour}`, `~slow cook low{7.5%hours}`.
- **Section headings** for multi-part recipes (components, fillings, variations): `= Section Name =`.
- **Notes/tips**: a line beginning with `>` — serving suggestions, tips, or personal observations (e.g. `> Serve with spaghetti or other pasta.`).

### Style notes

- Units are free text after `%`: `g`, `kg`, `ml`, `tsp`, `tbsp`, `clove(s)`, `large`, `small`, `tin × 400 g`, etc.
- Temperatures are given in °C (e.g. `180°C`, fan vs conventional noted where relevant).
- No markdown formatting (`**`, `*`, backticks, links) is used in bodies — stick to the cooklang constructs above.
- Bullet lists (`-`) appear only in the frontmatter `tags` list, never in method bodies.

## Known minor deviations (leave alone unless asked)

A small number of older files deviate from the dominant conventions: lowercase `difficulty` values (`easy`, `medium`), one file using `serves:` instead of `servings:`, one `cook time: 1.5h`, a trailing space in one `prep time`, and one ISBN missing its closing `>`. The formats above are the ones to use for new or updated recipes.
