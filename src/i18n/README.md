# Vietnamese interface (i18n)

The app's English strings stay inline in the components. Vietnamese is a
dictionary layer applied to the rendered DOM by `UiTranslator`
(`src/i18n/ui-translator.tsx`):

- `ui.lang` in `workspace_settings` (`en` | `vi`), toggled by the EN/VI button
  in the top bar (`src/components/shell/language-toggle.tsx`).
- `src/app/layout.tsx` reads it, sets `<html lang>` and mounts the translator.
- The translator swaps text nodes and `placeholder` / `title` / `aria-label`
  values that exactly match a dictionary key (whitespace-normalised), then
  watches DOM mutations so React re-renders get re-translated. Elements with
  `data-no-translate` and `code` / `pre` / inputs are skipped.
- Missing key: the English string stays. Nothing breaks.

## Dictionary files

| File | Contents |
|---|---|
| `src/i18n/vi.ts` → `VI_MANUAL` | Hand-checked core strings (navigation, common labels). Wins over auto. |
| `src/i18n/vi-auto.json` | Bulk translation generated from the TSX string scan (≈3,200 entries). |

## Regenerate the auto dictionary after pulling upstream

1. Extract UI strings from `src/**/*.tsx` (JSX text + `placeholder` / `title` /
   `aria-label` attributes); skip code-like strings (no `; { } =` etc.), decode
   HTML entities, trim, dedupe.
2. Translate each batch as a JSON array with an OpenAI-compatible model, asking
   for a same-length JSON array of Vietnamese strings. The bulk pass used
   magpie `group/daily` with `thinking: {type: "disabled"}` — ~75k tokens for
   the whole set.
3. Merge: `{ ...auto, ...manual }` (see bottom of `vi.ts`).
4. Rebuild the image and check one page with `ui.lang = vi`.

## Why not `t()` calls everywhere

Upstream releases almost daily and touches hundreds of files. Rewriting every
string into a translation call would conflict on every sync; a dictionary layer
touches 4 upstream files (`layout.tsx`, `top-bar.tsx`, `settings-store.ts`,
`wizard.tsx`) and new files only.
