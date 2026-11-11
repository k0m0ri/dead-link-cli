# Requirements: links

1. WHEN the user runs `links add <url> <title> [tag...]` THE SYSTEM SHALL append the bookmark to the JSON store.
2. WHEN the user runs `links list` THE SYSTEM SHALL print one numbered line per bookmark, or `(no links)` if empty.
3. WHEN the user runs `links search <query>` THE SYSTEM SHALL return bookmarks whose title, URL or any tag contains the query, case-insensitively.
4. Duplicate URL handling: TBD (reject, update, or allow duplicates).
