#!/usr/bin/env node
import { addLink, listLinks, searchLinks } from "./links.js";

const FILE = process.env.LINKS_FILE ?? "links.json";

function usage(): never {
  console.error(
    "usage: links add <url> <title> [tag...] | links list | links search <query>",
  );
  process.exit(1);
}

const [cmd, ...args] = process.argv.slice(2);

switch (cmd) {
  case "add": {
    const [url, title, ...tags] = args;
    if (!url || !title) usage();
    addLink(FILE, url, title, tags);
    console.log(`added: ${title}`);
    break;
  }
  case "list":
    console.log(listLinks(FILE));
    break;
  case "search": {
    const [query] = args;
    if (!query) usage();
    const hits = searchLinks(FILE, query);
    console.log(
      hits.length === 0
        ? "(no matches)"
        : hits.map((l) => `${l.title} <${l.url}>`).join("\n"),
    );
    break;
  }
  default:
    usage();
}
