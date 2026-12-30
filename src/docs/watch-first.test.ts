import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";
import { WATCHING_NOTE, SITE } from "../llms/build.ts";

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
    assert.match(page("account/preferences.md"), /holds all your rules, the built-in filters, spam protection, and your vacation and after-hours replies/);
  });
});

// While MailPrism only watches, a rule lists what it would do and does nothing
// (lib/services/rule-engine/rule-action-suppression.ts). A page that has
// people switch a rule on says so once, with <WatchingNote /> or in a step.
describe("what a new customer's rules do while MailPrism only watches", () => {
  const RAW = (path: string) => readFileSync(new URL(`../../docs/${path}`, import.meta.url), "utf8");

  it("has the shared note, once and on a line of its own, where a rule is switched on", () => {
    for (const path of [
      "ai/smart-rules.md",
      "contacts/whitelist-email-address-gmail.md",
      "notifications/rule-notification-emails.md",
      "recipes/client-email-response-time-gmail.md",
      "recipes/founder-email-gmail.md",
      "recipes/freelancer-client-email-gmail.md",
      "rules/actions.md",
      "rules/best-practices.md",
      "rules/building-with-ai.md",
      "rules/import-export.md",
      "rules/library.md",
      "rules/scheduling-recurrence.md",
      "tracking/nudges-and-reminders.md",
    ]) {
      assert.equal(RAW(path).split("\n\n<WatchingNote />\n\n").length, 2, path);
    }
  });

  it("says it on every guide whose last card is about a MailPrism rule", () => {
    let guides = 0;
    for (const { path } of PAGES) {
      const card = RAW(path).match(/<DoneWhen>([\s\S]*?)<\/DoneWhen>/)?.[1];
      if (!card || !/Rule Logs|Forwarding Activity|\*MailPrism: Rule/.test(card)) continue;
      guides += 1;
      assert.ok(
        card.includes("\n\n<WatchingNote />\n\n") || /only\s+watching/.test(RAW(path)),
        `${path}: add <WatchingNote /> at the end of <DoneWhen>`,
      );
    }
    assert.ok(guides >= 15, `only ${guides} guides found`);
  });

  it("reads the same on the site and in llms-full.txt", () => {
    const component = COMPONENTS.find((c) => c.path === "Guide/WatchingNote.tsx");
    assert.ok(component);
    const onSite = component.text
      .replace(/^.*?<p[^>]*>/, "")
      .replace(/<\/p>.*$/, "")
      .replace(/\{' '\}/g, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    const inFile = WATCHING_NOTE.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    assert.equal(onSite, inFile);
    const link = "/getting-started/dashboard#while-mailprism-is-only-watching";
    assert.ok(component.text.includes(`to="${link}"`));
    assert.ok(WATCHING_NOTE.includes(`(${SITE}${link})`));
  });
});

// AI adds a new conversation to Needs Action when the person has written to the
// sender before or marked them Trusted (lib/services/state-evaluation/). A first
// email from anyone else waits in the Untracked list, when AI finds that it only needs a reply.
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
      assert.match(
        page(path),
        /A first email from (someone new|a new lead), when AI finds that it only needs a reply, is listed (in \*\*Replies\*\*, )?under \*\*Untracked\*\*[^.]*\*\*Track & trust sender\*\*/i,
        path,
      );
      assert.doesNotMatch(page(path), /usually isn't added by itself/i, path);
    }
  });
});
