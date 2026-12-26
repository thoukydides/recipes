# AGENTS.md

Public collection of personal recipes in [Cooklang](https://cooklang.org/), published to
recipes.thouky.co.uk and the Cooklang Federation. Conversion is still in progress.

## Rules
- Recipes are `.cook` files (plus images) in `Savoury/` and `Sweet/`; change nothing else unless asked.
- Never commit or push: pushing publishes.
- Never invent sources, authors, image URLs, quantities, temperatures, or timings. Leave unknown fields out and say so.
- Temperatures and timings are tuned to the owner's oven and mixer: keep them unless asked.
- No home details, contact information, or sensitive remarks about people. Naming a person as source or author is fine.
- British English. Metric and °C for new text; do not convert existing quantities unless asked.

## Context budget
Do not read the whole collection: search it, and read one similar recipe as a template.

## Files
`<Title without filing-unsafe punctuation>.cook`; long titles may be shortened. Alternative versions
take ` v1`, ` v2` in filename and title. Local images: `<filename>.jpg`/`.png`, or `<filename>.2.jpg` for step 2.
UTF-8, LF, no newline at end of file.

## Metadata
YAML between `---` lines. `title` first, `tags` last. Fields in this order:

| Field | Value |
|---|---|
| `title` | display name |
| `description` | one line |
| `source` | URL, person, or book: `Nigella Express <urn:isbn:9780701181840>` |
| `author` | whenever there is a `source` |
| `servings` or `yield` | `4`, or counted output: `12%scones`, `2%loaves` |
| `image` | `https://` URL; not if there is a local image. Expected for URL sources |
| `course` | `Main`, `Side`, `Starter`, `Dessert`, `Breakfast`, `Bread`, `Snack`, `Condiment`, `Seasoning` |
| `locale` | `en_GB` |
| `prep time`, `cook time` | `15m`, `1h20m`; omit `cook time` if nothing is cooked |
| `difficulty` | `Easy`, `Medium`, `Hard` |
| `cuisine` | `British`, `Greek`, … |
| `diet` | `Vegetarian` when it applies |
| `tags` | block list, lower kebab-case, alphabetical |

Aim for `description`, `source`, and `cuisine` on every recipe. Use no other fields.
Tags include: folder (`savoury`/`sweet`), course (`main-course`, `side-dish`, `dessert`, …),
cuisine, any diet, and any second cuisine; then dish type or key feature (`soup`, `seafood`).

## Body
Plain prose, one paragraph per step, blank line between. No Markdown or lists.
- Ingredient: `@beef mince{1%kg}`, `@eggs{4}`, `@basil{bunch}`, `@paprika{}`.
  Multi-word names NEED braces. Optional: `@?dill{}`.
- Preparation, straight after the braces: `@onions{2%large}(finely chopped)`.
- Mark an ingredient where its quantity is used; refer to it later in plain words, or it is listed twice.
- Another recipe: `@./Sweet/Lemon Curd{}`.
- Equipment: `#baking tray{}`, `#20 cm cake tin{}`, `#pan`.
- Time: `~{30%minutes}`; use a name only for overlapping timers: `~first rise{1%hour}`.
- Sections for components: `= Sauce =`.
- Tips and serving suggestions: lines starting `>`.

## Converting a recipe
Keep every ingredient, quantity, and step. Flag anything ambiguous or missing rather than filling the gap.

## Check your changes
1. `npm run validate` (needs the `cook` CLI). The only acceptable warning is for an item-count `yield`
   (`Expected 'number' but got 'string'`).
2. `npm run check-metadata`. It always exits 0 and older files have known gaps, so check the
   lines for files you touched. It does not check allowed values.
3. `npm run sort-metadata` fixes field and tag order.
4. After editing `bin/`: `npm run lint`.

Report missing information and assumptions.
