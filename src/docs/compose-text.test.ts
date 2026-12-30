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

// Minimize keeps the text in the open tab until it is sent or discarded. It is
// never a Gmail draft, so a reload or a sign-out ends it.
describe("text left in the compose panel", () => {
  it("no page says that minimizing or closing the panel loses it", () => {
    for (const { path, text } of PAGES) {
      assert.doesNotMatch(
        text,
        /What you wrote isn't kept|isn't saved until you send it|close or minimize the panel|close the box and it's gone|MailPrism doesn't keep what you wrote/i,
        path,
      );
    }
  });

  it("both pages say that it is kept, and what ends it", () => {
    for (const path of ["inbox/composing.md", "ai/write-email-replies-with-ai-gmail.md"]) {
      const text = PAGES.find((page) => page.path === path)?.text ?? "";
      assert.match(text, /\*\*Minimize\*\* \(–\)[^.]*keeps [^.]* for now/, path);
      assert.match(text, /reload the page, close the tab, switch workspaces or sign out, it's gone/, path);
    }
  });
});
