import { existsSync, readFileSync, writeFileSync } from "node:fs";

export interface Link {
  url: string;
  title: string;
  tags: string[];
}

export function loadLinks(path: string): Link[] {
  if (!existsSync(path)) return [];
  const raw = readFileSync(path, "utf8");
  if (raw.trim() === "") return [];
  return JSON.parse(raw) as Link[];
}

export function saveLinks(path: string, links: Link[]): void {
  writeFileSync(path, JSON.stringify(links, null, 2) + "\n", "utf8");
}
