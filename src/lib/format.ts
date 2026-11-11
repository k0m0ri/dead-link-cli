import type { Link } from "./store.js";

export function renderLinkLine(link: Link, index: number): string {
  const tags = link.tags.length > 0 ? ` [${link.tags.join(", ")}]` : "";
  return `${index + 1}. ${link.title} <${link.url}>${tags}`;
}
