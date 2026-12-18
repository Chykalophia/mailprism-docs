/**
 * Structured data (schema.org FAQPage JSON-LD) for "Gmail Email Tools Compared"
 * (docs/help/gmail-email-tools-compared.mdx): the questions a founder or
 * freelancer asks a search engine or an AI assistant when weighing Gmail's own
 * filters, SaneBox, Fyxer, Shortwave and MailPrism, with the page's answers.
 *
 * Each answer is, word for word, the paragraph under that question's heading in
 * the page's "Questions and answers" section (structuredData.test.ts checks it),
 * so the markup never says more than a reader sees. No rating, review, user
 * count, certification or time-saved claim goes here.
 */

export const PAGE_URL = 'https://docs.mailprism.ai/help/gmail-email-tools-compared';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: "Is MailPrism a good SaneBox alternative?",
    answer:
      "It is if your mail is on Gmail and you want rules you can read instead of a filter that learns. SaneBox moves mail into folders by learning from where you drag it, and works with almost any provider. MailPrism runs rules you write on your Gmail, shows each action in a rule log, with Undo for runs that can be reversed, tracks which conversations wait on your reply, and sends follow-ups. If you're not on Gmail, SaneBox is the better pick.",
  },
  {
    question: "Is MailPrism a good Fyxer alternative?",
    answer:
      "It is if you're on Gmail, want to decide how your mail is sorted, and don't need meeting notes. Fyxer sorts into fixed categories and drafts replies and follow-ups for you to send, on Gmail and Outlook, from $37 a seat a month billed annually. MailPrism lets you write rules and, on Pro and Team, your own AI categories, logs every action, with Undo for runs that can be reversed, and can send follow-ups for you, from $12 a month.",
  },
  {
    question: "Is MailPrism a good Shortwave alternative?",
    answer:
      "It is if you want to keep Gmail rather than switch to a new email app. Shortwave is an AI email app for Gmail and Google Workspace accounts, with its own inbox, scheduled send and read statuses. MailPrism works on your Gmail in the background: rules with a log (and Undo for runs that can be reversed), reply tracking, and follow-ups, with a Free plan that has no AI unless you're on a paid team, and paid plans from $12 a month.",
  },
  {
    question: "Are Gmail's own filters enough?",
    answer:
      "Often, yes. If you can describe the mail you want moved by its sender or a fixed phrase, Gmail filters do it for free. They stop when you need to sort by what an email is about, by your history with a sender, or to keep a list of conversations waiting on your reply, and Gmail doesn't show which filter acted on an email or let you undo it.",
  },
  {
    question: "Which of these work with Outlook?",
    answer:
      "SaneBox and Fyxer work with Microsoft 365 as well as Gmail, and so does Superhuman. MailPrism and Shortwave need a Gmail or Google Workspace account.",
  },
  {
    question: "Which is cheapest for one person?",
    answer:
      "Gmail's own filters are free. Among paid tools, SaneBox's Snack plan starts lowest, from $5.42 a month billed annually, with 2 features. MailPrism's Free plan costs nothing and has no AI unless you're a member of a paid team, and Personal is $12 a month ($9 a month billed yearly) with AI. Fyxer and Shortwave start at $37 a seat a month billed annually and $30 a seat a month.",
  },
  {
    question: "Can I try MailPrism next to the tool I use now?",
    answer:
      "Yes. They all work on the same Gmail account, so nothing has to go. MailPrism's built-in filters are on from the moment you connect, so if another tool also moves newsletters or promotions, two tools may move the same mail. You can switch each built-in filter off under Rules, then Built-in, and see what moved an email in the Rule Logs.",
  },
];

export const emailToolsStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: PAGE_URL,
  name: 'Gmail Email Tools Compared',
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
  return scriptSafeJson(emailToolsStructuredData);
}
