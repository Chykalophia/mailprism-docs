/**
 * Structured data (schema.org FAQPage JSON-LD) for "How to Sort Client Emails
 * Automatically in Gmail" (docs/recipes/sort-client-emails-automatically-gmail.mdx):
 * the questions a freelancer or small founder asks a search engine or an AI
 * assistant about client mail buried in Gmail, with the page's answers.
 *
 * Each answer is, word for word, the paragraph under that question's heading in
 * the page's "Questions and answers" section (structuredData.test.ts checks it),
 * so the markup never says more than a reader sees. No rating, review, user
 * count, certification or time-saved claim goes here.
 */

export const PAGE_URL = 'https://docs.mailprism.ai/recipes/sort-client-emails-automatically-gmail';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: "Can Gmail sort client emails automatically without an app?",
    answer:
      "Partly. A Gmail filter can label and star mail from a client's address or domain as it arrives, one filter per search. Gmail doesn't show which filter acted on an email, has no undo for a filter's work, and doesn't keep a list of the client emails you still owe an answer. MailPrism adds those: a rule log for every email a rule touched, Undo, and reply tracking.",
  },
  {
    question: "Do I need AI to sort client email?",
    answer:
      "No. A rule that matches a client's address or domain uses no AI, so it works on MailPrism's Free plan: up to 3 rules with 2 actions each, such as a label and reply tracking. The newsletters, promotions and social filters sort from Gmail's own tabs, also without AI. A Free member of a team workspace whose owner is on a paid plan uses that team's AI. AI sorting by the Receipts & Updates and Cold Email filters starts on Personal, at $12 a month ($9 a month billed yearly), while AI processing is allowed.",
  },
  {
    question: "How do I see why an email was labelled or archived?",
    answer:
      "Open Analytics, then Rule Logs, in MailPrism, and search for the email by sender or subject. Its entry shows each rule that ran on it, built-in filters included, which conditions matched and which didn't, and the actions each rule took. When AI was involved, it also shows the AI's classification, confidence and reasoning.",
  },
  {
    question: "What if a rule sorts a client email the wrong way?",
    answer:
      "Undo it from the rule log. Undo takes back what that rule did to the email, such as a label, an archive or a star, for 48 hours by default; a workspace owner or admin can set 24, 48 or 72 hours. Undo + leave sender out also stops that rule acting on that sender again. Mail a rule sent, forwarded, trashed or moved to Spam can't be undone.",
  },
  {
    question: "How do I know which client emails still need my reply?",
    answer:
      "Add Track Response Needed to each client rule. Each email from that client then goes on Needs Action in MailPrism's Replies, a quick \"thanks!\" too, and the conversation moves to Awaiting Reply once you answer. This works on every plan, Free included; on Free, add a conversation from anyone else by hand with Track. On Personal and up, with AI processing allowed, AI also reads new mail and adds conversations that need you from people you've written to before, even if no rule names them. A first email from a new lead, when AI finds that it only needs a reply, is listed under Untracked, where one press adds it. Where AI puts a conversation somewhere else, its call stands: an email you're only CC'd on, where the client expects a reply from someone else, can go to Awaiting Reply.",
  },
  {
    question: "Can MailPrism write replies to my clients?",
    answer:
      "Yes, on Personal and up, or in a paid team's workspace, while AI processing is allowed. Click Reply, then Templates and Ask AI, and MailPrism drafts a reply for you to edit and send; a rule can also leave a draft in the thread, or send a reply for you. Each reply MailPrism's AI writes uses one AI credit: Personal has 50 a month, Pro 1,000, and a reply written on your own AI key, on Team, uses none. Automatic replies and follow-ups are capped at 3 to any one address in 24 hours.",
  },
  {
    question: "Which plan do I need?",
    answer:
      "Free sorts client mail with up to 3 rules and no AI (a Free member of a paid team uses its AI). Personal, at $12 a month ($9 a month billed yearly), adds AI sorting with 3,500 AI analyses and 50 AI credits a month, and 5 rules. Pro, at $24 a month ($19 a month billed yearly), has 20 rules, 13,000 AI analyses and 1,000 AI credits a month, and up to 3 Gmail accounts. MailPrism works with Gmail and Google Workspace only.",
  },
];

export const clientEmailStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: PAGE_URL,
  name: 'How to Sort Client Emails Automatically in Gmail',
  about: {'@type': 'SoftwareApplication', name: 'MailPrism', url: 'https://mailprism.ai'},
  audience: {'@type': 'Audience', audienceType: 'Freelancers and small founders who work from Gmail or Google Workspace'},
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
  return scriptSafeJson(clientEmailStructuredData);
}
