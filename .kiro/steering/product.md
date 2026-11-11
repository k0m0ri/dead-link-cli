# Product

`links` (package `link-cli`) is a small command-line bookmark manager.

- `links add <url> <title> [tag...]` saves a bookmark.
- `links list` prints all bookmarks as numbered lines.
- `links search <query>` finds bookmarks by partial, case-insensitive match on title, URL or tag.

Data lives in a single JSON file (`links.json`, or the path in `LINKS_FILE`).
