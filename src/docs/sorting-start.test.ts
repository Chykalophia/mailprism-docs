import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";

const DOCS = new URL("../../docs/", import.meta.url);

const PAGES = (readdirSync(DOCS, { recursive: true }) as string[])
  .filter((path) => /\.mdx?$/.test(path))
  .map((path) => ({
    path: path.replaceAll("\\", "/"),
    text: readFileSync(new URL(path, DOCS), "utf8").replace(/\s+/g, " "),
  }));

// Sorting starts at the moment Gmail is connected; older mail is sorted only
// when someone asks for it (MailPrism pull requests 3871 and 3865).
describe("where sorting starts", () => {
  it("promises no look back at mail from before connecting", () => {
    for (const { path, text } of PAGES) {
      assert.doesNotMatch(text, /looks? back about|(last|past) (two|2) days\b/i, path);
    }
  });

  it("never says older mail isn't read: the app copies recent mail to show the inbox", () => {
    for (const { path, text } of PAGES) {
      assert.doesNotMatch(text, /doesn't (go|look) through (what's|the mail) already/i, path);
    }
  });

  it("says where mail someone already has stays, on the page the others link to", () => {
    const page = PAGES.find(({ path }) => path === "getting-started/connecting-gmail.md");
    assert.ok(page);
    assert.match(page.text, /Mail you already have stays where it is/);
    assert.match(page.text, /the whole conversation goes with it/);
    assert.match(page.text, /\*\*Sort my last 7 days\*\* during setup/);
  });

  it("doesn't send anyone to the setup button to fill Needs Action", () => {
    const page = PAGES.find(({ path }) => path === "tracking/find-unanswered-emails-gmail.md");
    assert.ok(page);
    assert.match(page.text, /doesn't look for answers you owe/);
    assert.match(page.text, /still needs an answer, add it with \*\*Track\*\*/);
  });
});
