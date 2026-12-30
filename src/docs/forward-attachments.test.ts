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

function page(path: string): string {
  const found = PAGES.find((candidate) => candidate.path === path);
  assert.ok(found, path);
  return found.text;
}

// A rule's forward carries the email's attachments unless its Include
// attachments switch is off. A quick action with an address, and a test
// forward, carry none.
describe("attachments of a forwarded email", () => {
  it("no page says that a rule forwards without them", () => {
    for (const { path, text } of PAGES) {
      assert.doesNotMatch(
        text,
        /\*\*No attachments\.\*\*|but not its (attachments|attached files)|by default, without its attachments|\| Attachments \|[^|]*\| Not included \|/i,
        path,
      );
    }
  });

  it("the reference names the switch, the limit and what happens to a file that doesn't fit", () => {
    const text = page("rules/actions.md");
    assert.match(text, /### Attachments When a rule forwards to an email address, the email's attachments go along\./);
    assert.match(text, /turn off \*\*Include attachments\*\*/);
    assert.match(text, /\*\*Up to 25 MB\.\*\*/);
    assert.match(text, /A file that doesn't fit is left out\. The rest is still sent\./);
  });

  it("every page that explains forwarding says how to leave them out", () => {
    for (const path of [
      "account/preferences.md",
      "integrations/forwarding.md",
      "integrations/auto-forward-specific-emails-gmail.md",
      "integrations/forward-multiple-emails-gmail.md",
    ]) {
      assert.match(page(path), /turn off \*\*Include attachments\*\*/, path);
    }
  });

  it("names the two forwards that carry none", () => {
    assert.match(page("inbox/quick-actions.md"), /With an address, the email is sent without its attachments/);
    assert.match(page("account/preferences.md"), /\*\*test\*\* forward \(it carries no attachments\)/);
  });
});
