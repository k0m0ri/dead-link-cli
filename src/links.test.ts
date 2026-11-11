import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { addLink, listLinks, searchLinks } from "./links.js";

let dir: string;
let file: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "links-"));
  file = join(dir, "links.json");
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe("add", () => {
  it("stores a link with tags", () => {
    const link = addLink(file, "https://example.com", "Example", ["demo"]);
    expect(link).toEqual({
      url: "https://example.com",
      title: "Example",
      tags: ["demo"],
    });
  });
});

describe("list", () => {
  it("says so when empty", () => {
    expect(listLinks(file)).toBe("(no links)");
  });

  it("renders one numbered line per link", () => {
    addLink(file, "https://example.com", "Example", ["demo"]);
    addLink(file, "https://nodejs.org", "Node");
    expect(listLinks(file)).toBe(
      "1. Example <https://example.com> [demo]\n2. Node <https://nodejs.org>",
    );
  });
});

describe("search", () => {
  beforeEach(() => {
    addLink(file, "https://example.com", "Example Site", ["demo"]);
    addLink(file, "https://nodejs.org", "Node.js", ["runtime"]);
  });

  it("matches partial titles case-insensitively", () => {
    expect(searchLinks(file, "xamp").map((l) => l.title)).toEqual([
      "Example Site",
    ]);
  });

  it("matches partial tags", () => {
    expect(searchLinks(file, "runt").map((l) => l.title)).toEqual(["Node.js"]);
  });

  it("matches partial urls", () => {
    expect(searchLinks(file, "nodejs").length).toBe(1);
  });

  it("returns nothing when no match", () => {
    expect(searchLinks(file, "zzz")).toEqual([]);
  });
});
