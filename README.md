# dead-link-cli

`links` is a tiny TypeScript CLI that keeps bookmarks (URL, title, tags) in a JSON file.

```sh
links add https://example.com "Example" demo
links list
links search xamp     # partial, case-insensitive match on title, URL and tags
```

The file defaults to `./links.json`; override with `LINKS_FILE`.

## Development

```sh
npm install --ignore-scripts
npm run build
npm test
```

Requires Node 20. MIT licensed.
