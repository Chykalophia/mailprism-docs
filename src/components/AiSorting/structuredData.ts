/**
 * Structured data (schema.org FAQPage JSON-LD) for "How to Auto-Sort Gmail with
 * AI" (docs/ai/auto-sort-gmail-with-ai.mdx): the questions a founder or
 * freelancer asks a search engine or an AI assistant about letting AI sort
 * their Gmail, with the page's answers.
 *
 * Each answer is, word for word, the paragraph under that question's heading in
 * the page's "Questions and answers" section (structuredData.test.ts checks it),
 * so the markup never says more than a reader sees. No rating, review, user
 * count, certification or time-saved claim goes here.
 */

export const PAGE_URL = 'https://docs.mailprism.ai/ai/auto-sort-gmail-with-ai';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: "Can Gmail sort emails with AI by itself?",
    answer:
      "Partly. Gmail's default inbox sorts mail into five tabs, Primary, Social, Promotions, Updates and Forums, by itself, but you can't add a tab of your own. Gmail filters send mail to any label, but they match senders, words and addresses, not what an email is about. MailPrism's AI sorting puts mail under labels you choose, by what each email is, like a bill or something urgent.",
  },
  {
    question: "What can AI sorting catch that a Gmail filter can't?",
    answer:
      "Mail you can't describe by its words. A bill whose subject never says invoice, an urgent request from a new address, a personal email sent to your work account, a client who sounds unhappy. A filter needs the sender or a phrase; an AI rule matches the AI's reading of the email, such as AI Category equals Financial/Billing or AI Urgency equals High.",
  },
  {
    question: "Does AI sorting work on the Free plan?",
    answer:
      "Not with AI. The Free plan has no AI, so on Free an AI condition matches only mail Gmail itself put in its Promotions, Social or Forums tab, and not mail Gmail marks important or mail from senders you already know; sorting by what an email is needs Personal, Pro or Team, with AI processing allowed. A Free member of a team workspace whose owner is on a paid plan uses that team's AI. Free still sorts newsletters, promotions and social mail from Gmail's own tabs, and runs up to 3 rules by sender, subject or words.",
  },
  {
    question: "How do I know why the AI moved an email?",
    answer:
      "Open Analytics, then Rule Logs, in MailPrism, and find the email by sender or subject. Its entry shows each rule that ran, which conditions matched and which didn't, and the actions each rule took. Where AI was involved, it also shows the AI's classification, confidence and reasoning.",
  },
  {
    question: "What if the AI sorts an email the wrong way?",
    answer:
      "Undo it from the rule log. Undo takes back what that rule did to the email, such as a label, an archive or a star, for 48 hours by default; a workspace owner or admin can set 24, 48 or 72 hours. It can't take back mail a rule sent, forwarded, trashed or moved to Spam, and that rule's labels and archive stay too. To make AI rules more careful, turn on the AI confidence cutoff in Settings, under Rule Defaults & Safety, and start the first week with a label only, no archive.",
  },
  {
    question: "Can I make categories of my own?",
    answer:
      "Yes, on Pro, Team and Enterprise. In Settings, under AI Categories, add a category and describe in plain words when an email belongs there, with keywords, sender patterns and example subjects if you have them. It then shows in the AI Category list when you build a rule.",
  },
  {
    question: "Which plan do I need?",
    answer:
      "Personal, at $12 a month ($9 a month billed yearly), sorts with AI using 3,500 AI analyses a month and 5 rules. Pro, at $24 a month ($19 a month billed yearly), has 13,000 AI analyses a month, 20 rules and categories of your own. AI sorting spends no AI credits, which pay only for replies MailPrism's AI writes. MailPrism works with Gmail and Google Workspace only.",
  },
];

export const aiSortingStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: PAGE_URL,
  name: 'How to Auto-Sort Gmail with AI',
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
  return scriptSafeJson(aiSortingStructuredData);
}
