/**
 * Structured data (schema.org FAQPage JSON-LD) for "How to Stop Missing Client
 * Emails in Gmail" (docs/recipes/stop-missing-client-emails-gmail.mdx): the
 * questions a founder or freelancer asks a search engine or an AI assistant
 * when client emails slip past them in Gmail, with the page's answers.
 *
 * Each answer is, word for word, the paragraph under that question's heading in
 * the page's "Questions and answers" section (structuredData.test.ts checks it),
 * so the markup never says more than a reader sees. No rating, review, user
 * count, certification or time-saved claim goes here.
 */

export const PAGE_URL = 'https://docs.mailprism.ai/recipes/stop-missing-client-emails-gmail';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: "Why do client emails go missing in Gmail?",
    answer:
      "Most arrive and get moved: to Spam, to the Promotions or Updates tab, or out of the inbox by a filter or an app. The rest arrive where they should and get lost under other mail, or get read on a phone and never answered. To see which one happened, search Gmail for in:anywhere from: and the client's address, like in:anywhere from:jane@acme.com. An ordinary Gmail search leaves out Spam and Trash, and in:anywhere includes them.",
  },
  {
    question: "How do I keep a client's emails out of Spam in Gmail?",
    answer:
      "Make a Gmail filter on the client's address or company domain and tick Never send it to Spam. For an email that's already in Spam, open it and click Not spam. If you use MailPrism, set the client's Status to Trusted (Allowlist) in Contacts too, so the checks of MailPrism's own Spam Protection leave them alone.",
  },
  {
    question: "How do I stop client emails going to the Promotions tab?",
    answer:
      "Make a Gmail filter on the client's address or company domain, tick Categorize as and choose Primary. Gmail then keeps their mail in your Primary tab. Without AI, as on MailPrism's Free plan, MailPrism's built-in filters sort only mail Gmail put in its Promotions, Social or Forums tab, so the filter keeps them off your client's mail too. A Free member of a team workspace whose owner is on a paid plan uses that team's AI.",
  },
  {
    question: "How do I make sure I reply to every client email?",
    answer:
      "Make a MailPrism rule that matches your clients' addresses, with the action Track Response Needed. Each client email then waits under Needs Action in Replies until you answer it, moves to Awaiting Reply when you do, and comes back to Needs Action when the client writes back. It works on the Free plan, with no AI.",
  },
  {
    question: "Can I get an alert only when a client emails me?",
    answer:
      "Yes. Add the action Send Me a Notification Email to the same rule. MailPrism then emails you an alert, at the address you sign in to MailPrism with, each time a client's email matches the rule. Everything else waits in your inbox without one.",
  },
  {
    question: "Do I need a paid plan for this?",
    answer:
      "No. Free runs 3 rules with 2 actions each, enough for a client rule that tracks replies and sends alerts, and processes 500 emails a month. Personal, at $12 a month ($9 a month billed yearly), holds 3 actions in a rule, 5 rules and 2,500 emails a month, and with AI processing on, its AI adds mail that needs an answer from people you've written to before, even if no rule names them. A first email from a new lead, when AI finds that it only needs a reply, is listed under Untracked, where one press adds it. On Free, add it with Track or a rule. MailPrism works with Gmail and Google Workspace only.",
  },
];

export const missingClientEmailsStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: PAGE_URL,
  name: 'How to Stop Missing Client Emails in Gmail',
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
  return scriptSafeJson(missingClientEmailsStructuredData);
}
