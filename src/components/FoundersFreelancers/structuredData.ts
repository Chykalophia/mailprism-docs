/**
 * Structured data (schema.org FAQPage JSON-LD) for "Email for Founders and
 * Freelancers" (docs/founders-and-freelancers.mdx): the questions a founder or
 * freelancer asks an assistant or a search engine about a one-person inbox,
 * with the page's answers.
 *
 * Each answer is, word for word, the first paragraph under that question's
 * heading on the page (structuredData.test.ts checks it), so the markup never
 * says more than a reader sees. No rating, review, user count, certification
 * or time-saved claim goes here.
 */

export const PAGE_URL = 'https://docs.mailprism.ai/founders-and-freelancers';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: "How do I stop drowning in client email?",
    answer:
      "Move the mail that isn't from clients out of your inbox, and keep one list of the conversations that are waiting on you. MailPrism does both in Gmail. It starts by watching, and changes nothing in your Gmail until you press Start sorting. From then on, its built-in filters label and archive newsletters, promotions and social notifications, and on Personal and up, with AI processing allowed, Receipts & Updates and Cold Email too. Your own rules label and star client mail so it stands out, and reply tracking lists each conversation that needs your answer. Archived mail stays in Gmail under its label, so nothing is lost.",
  },
  {
    question: "How do I triage my inbox when I work alone?",
    answer:
      "Decide each email's fate once: it needs you, it's waiting on someone else, or it can be filed. MailPrism's reply tracking shows whose turn it is in each tracked conversation, Needs Action (waiting on you) or Awaiting Reply (waiting on someone else), and moves it as people write back. On Personal and up, and for a Free member of a paid team, while AI processing is allowed, AI adds new mail that needs you from people you've written to before to that list by itself, and sorts mail by category and urgency. A first email from someone new, when AI finds that it only needs a reply, is listed under Untracked, where one press adds it. On Free, you add conversations yourself, with Track or a rule.",
  },
  {
    question: "How do I make sure no client email goes unanswered?",
    answer:
      "Keep a list of every conversation where the next reply is yours, and work from it. Gmail can't search for emails you haven't answered, so MailPrism keeps that list for you: Needs Action holds each tracked conversation waiting on you, and a conversation leaves it when you reply. Response Analytics shows your average reply time, so you can see whether you keep the reply time you promised your clients. Reply tracking works on every plan; on Free you choose which conversations it follows.",
  },
  {
    question: "How can I reply faster without sounding like a bot?",
    answer:
      "Let AI write the first draft in your own style, then change what you'd say differently before you send it. On Personal and up, and for a Free member of a paid team, while AI processing is allowed, MailPrism writes a reply to the email you're answering into the reply box. A writing profile sets its tone, formality and length, and can learn from the mail you've sent. For answers you give again and again, a quick reply inserts saved text with a shortcut, and an AI template writes a reply that fits each email. Each reply MailPrism's AI writes uses one AI credit: Personal has 50 a month, Pro 1,000. A reply written on your own AI key, on Team, uses none.",
  },
  {
    question: "Can AI answer my email for me?",
    answer:
      "Yes, if you set it up, and it's safest to start with drafts. A rule with the Create Draft Reply action and an AI template, or AI Generated (no template), puts an AI-written reply in the email's Gmail thread, and nothing goes out until you send it. A rule with the Send Auto-Reply action sends the reply for you, and you don't see it first. MailPrism guards those sends: its reply actions skip auto-replies, out-of-office notes and mailing-list posts, so two auto-replies can't keep writing to each other; it never sends an automatic reply to a no-reply address; an email that asks for answers at another address, as many contact forms do, gets a draft to that address instead of a sent reply; an AI-written reply that names an email address that isn't in the email it answers, in your own addresses or in your reply settings, or repeats your own instructions word for word, is kept as a draft for you instead of sent; and MailPrism sends at most 3 automatic replies to any one address in 24 hours. AI-written replies need Personal and up, or a paid team's workspace, with AI processing allowed.",
  },
  {
    question: "How do I follow up when a client goes quiet?",
    answer:
      "Start a nudge on the email you sent. A nudge sends follow-ups to the person who hasn't replied, on the schedule you pick, and stops by itself as soon as they answer in that conversation. If they write to you from the same address in a new email instead, the follow-ups pause until you press Resume or Cancel. If they call you, choose Cancel Nudge, and the follow-ups stop. If someone else's email needs you instead, a reminder comes to you. Awaiting Reply lists every tracked conversation waiting on the other side.",
  },
  {
    question: "Which email AI suits a one-person business?",
    answer:
      "Look for one that works in the email you already use, that you can try without AI, and that you pay for by the month. If your work runs through Gmail or Google Workspace, MailPrism fits that: your mail stays in Gmail, the Free plan runs up to 3 rules with no AI (unless you join a paid team's workspace) and no card, and Personal at $12 a month ($9 a month billed yearly) adds AI sorting and AI-written replies on one Gmail account. Pro, at $24 a month ($19 a month billed yearly), is for a busy inbox or up to 3 Gmail accounts in one app. MailPrism doesn't work with Outlook or Microsoft 365.",
  },
  {
    question: "Is my clients' email safe with MailPrism?",
    answer:
      "MailPrism connects through Google's own sign-in (OAuth), so it never sees your Google password, and your mail stays in Gmail. On the Free plan no AI reads your mail, unless you're a member of a team workspace whose owner is on a paid plan. On Personal, Pro and Team, while AI processing is allowed, an email's subject, sender, recipients and body text go to Google Gemini, with OpenAI as the fallback, and by their terms the providers don't use it to train their models, except that Google may use it to train the tools that catch abuse of its AI. On Team you can run AI on your own OpenAI or Anthropic key instead. You can turn AI off in Settings, Privacy, AI Data Processing at any time.",
  },
  {
    question: "Can I try it today?",
    answer:
      "MailPrism is in an invite-only private beta. Joining the waitlist is free, with no card, and we'll email you when your invite is ready. Once you're in, you need no card for the Free plan, or for 7 days of Personal and its AI if it's your first paid plan. If your invite came with an offer, take that first.",
  },
];

export const foundersStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: PAGE_URL,
  name: 'Email for Founders and Freelancers',
  about: {'@type': 'SoftwareApplication', name: 'MailPrism', url: 'https://mailprism.ai'},
  audience: {'@type': 'Audience', audienceType: 'Founders and freelancers who work from Gmail or Google Workspace'},
  mainEntity: FAQ.map((entry) => ({
    '@type': 'Question',
    name: entry.question,
    acceptedAnswer: {'@type': 'Answer', text: entry.answer},
  })),
} as const;

/** JSON for a <script type="application/ld+json">: any "<" is written as \u003c, so it can't close the tag. */
export function scriptSafeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/** The JSON for the page's <script type="application/ld+json">, safe to inline in HTML. */
export function faqStructuredDataJson(): string {
  return scriptSafeJson(foundersStructuredData);
}
