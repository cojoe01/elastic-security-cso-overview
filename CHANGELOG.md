# Changelog

Elastic Security CSO Overview deck. Newest version first.

## How to keep this current

Every batch of changes that touches `slides/`, `notes.json`, or `fslides.config.js` gets a version bump. In the same commit:

1. Add a new entry at the top of this file, under a heading `## X.Y.Z (YYYY-MM-DD)`, grouped as Added, Changed, or Removed. Do not edit older entries.
2. Set the same version in `package.json` (`"version"`) and in the hidden slide `slides/version.html` (headline and a new top row; mark it `cur` and remove `cur` from the previous row).
3. After committing, tag it: `git tag vX.Y.Z`.

Versioning: while iterating, bump the minor for a batch of slide changes (0.1.0 to 0.2.0) and the patch for wording or typo fixes. Call it 1.0.0 when the deck is final and delivered.

`version.html` is listed in `disabled` in `fslides.config.js`, so it never shows in the player or the PDF.

## 0.1.0 (2026-12-16)

Added
- First framework: cover, 12 content slides, closing, and a hidden version slide.
- Speaker notes with "Need:" items for every missing figure or proof point.
- `BRIEF.md` with the source brief verbatim, assumptions, and open questions.
