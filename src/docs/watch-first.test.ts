import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";

const read = (dir: URL, wanted: RegExp) =>
  (readdirSync(dir, { recursive: true }) as string[])
    .filter((path) => wanted.test(path) && !/\.test\.tsx?$/.test(path))
    .map((path) => ({
      path: path.replaceAll("\\", "/"),
      text: readFileSync(new URL(path, dir), "utf8").replace(/\s+/g, " "),
    }));

const PAGES = read(new URL("../../docs/", import.meta.url), /\.mdx?$/);
const COMPONENTS = read(new URL("../components/", import.meta.url), /\.tsx?$/);
const page = (path: string) => {
  const found = PAGES.find((p) => p.path === path);
  assert.ok(found, `${path} is missing`);
  return found.text;
};

// In the app, somebody who is new starts with "Watch first" picked: MailPrism
// lists what it would do, and Gmail stays as it is until they press "Start
// sorting" (app/(wa)/onboarding/_steps/StartChoice.tsx and
// app/(wa)/(dashboard)/watching-banner.tsx). These are the words on its screens.
describe("how MailPrism starts for a new customer", () => {
  it("names both choices, the bar and the buttons as the app does", () => {
    const connecting = page("getting-started/connecting-gmail.md");
    for (const words of [
      "**Watch first**",
      "**Start sorting right away**",
      "**MailPrism is only watching**",
      "**See the list**",
      "**Start sorting**",
      "**Check my last 7 days**",
      "Nothing changes in your Gmail: no label, no archiving, no Spam, no draft",
      "MailPrism also reads new mail with AI while it only watches",
    ]) {
      assert.ok(connecting.includes(words), words);
    }
    const onboarding = page("getting-started/onboarding.md");
    for (const words of ["**Watch first**", "**Go to Dashboard**", "**Activate & Go to Dashboard**"]) {
      assert.ok(onboarding.includes(words), words);
    }
  });

  it("says nowhere that mail is sorted from the moment Gmail is connected", () => {
    const old = [
      /from the moment (you connect|Gmail is connected)(?! ?\]| ?\*)[^.|]{0,60}(label|archive|filters)/i,
      /(filters|spam protection|clicks\*\*) (are|is|act|start(ed)?)( on)? (from the moment|when) you connect(ed)? Gmail/i,
      /your automation is live/i,
    ];
    for (const { path, text } of [...PAGES, ...COMPONENTS]) {
      for (const words of old) assert.doesNotMatch(text, words, path);
    }
  });

  it("says that dry run mode holds spam protection too", () => {
    for (const { path, text } of PAGES) {
      assert.doesNotMatch(text, /doesn't hold everything|does not hold spam protection|Spam Protection keeps working/i, path);
    }
    assert.match(page("account/preferences.md"), /holds all your rules, the built-in filters and spam protection/);
  });
});

// AI adds a new conversation to Needs Action when the person has written to the
// sender before or marked them Trusted (lib/services/state-evaluation/).
describe("which new mail AI adds to Needs Action", () => {
  it("promises no first email from a stranger", () => {
    for (const { path, text } of [...PAGES, ...COMPONENTS]) {
      assert.doesNotMatch(text, /AI (also )?adds[^.]{0,80}people (your|no) rules? (don't know|names?)/i, path);
      assert.doesNotMatch(text, /nothing disappears silently/i, path);
    }
  });

  it("says what to do for a first email from someone new", () => {
    for (const path of [
      "recipes/stop-missing-client-emails-gmail.mdx",
      "recipes/sort-client-emails-automatically-gmail.mdx",
      "recipes/founder-email-gmail.md",
      "recipes/client-email-response-time-gmail.md",
      "recipes/freelancer-client-email-gmail.md",
      "tracking/find-unanswered-emails-gmail.md",
    ]) {
      assert.match(page(path), /A first email from someone new[^.]* usually isn't added by itself[:.] add it with \*\*Track\*\*/i, path);
    }
  });
});
