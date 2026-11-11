import { loadLinks, saveLinks, type Link } from "./lib/store.js";
import { renderLinkLine } from "./lib/format.js";

export function addLink(
  path: string,
  url: string,
  title: string,
  tags: string[] = [],
): Link {
  const links = loadLinks(path);
  const link: Link = { url, title, tags };
  links.push(link);
  saveLinks(path, links);
  return link;
}

export function listLinks(path: string): string {
  const links = loadLinks(path);
  if (links.length === 0) return "(no links)";
  return links.map((link, i) => formatLinkLine(link, i)).join("\n");
}

export function searchLinks(path: string, query: string): Link[] {
  const q = query.toLowerCase();
  return loadLinks(path).filter(
    (link) =>
      link.title.toLowerCase().includes(q) ||
      link.url.toLowerCase().includes(q) ||
      link.tags.some((tag) => tag.toLowerCase().includes(q)),
  );
}
