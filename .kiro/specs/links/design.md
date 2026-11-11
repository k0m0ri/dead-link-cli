# Design: links

- `src/cli.ts` dispatches `add` / `list` / `search` to `src/links.ts`.
- `src/links.ts` holds store operations and list rendering.
- `src/lib/store.ts` reads and writes the JSON file (`Link[]`).
- `src/lib/format.ts` exports `renderLinkLine(link, index)` for list output.
- Search is a substring match over title, URL and tags, lower-cased.
