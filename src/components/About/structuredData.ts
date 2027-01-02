/**
 * Structured data (schema.org JSON-LD) for "MailPrism at a glance"
 * (docs/about.mdx), so search engines and AI assistants can read the page's
 * facts as facts: what MailPrism is, its plans and prices, and the page's
 * questions with their answers.
 *
 * Each FAQ answer is, word for word, the first paragraph under that question's
 * heading on the page (structuredData.test.ts checks it), so the markup never
 * says more than a reader sees. Prices are the list prices that the plans page
 * (docs/account/plans.md) and the pricing page show. No rating, review, user
 * count, certification or time-saved claim goes here.
 */

import {ORGANIZATION_ID} from '../../seo/brand.ts';

export const ABOUT_URL = 'https://docs.mailprism.ai/about';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: 'What does MailPrism do?',
    answer:
      "MailPrism connects to your Gmail account and works on your mail as it arrives. It runs rules you set (when an email matches your conditions, it runs your actions), and keeps track of which conversations need your reply and which are waiting on someone else. On a paid plan, yours or your team's, and while AI processing is allowed, it also sorts mail with AI, adds new mail that needs you from people you've written to before to that list by itself, and writes replies with AI: drafts you edit before you send, or replies that a rule you set up sends for you. Your mail stays in Gmail, so you can keep using Gmail as usual.",
  },
  {
    question: 'Who is MailPrism for?',
    answer:
      'MailPrism is for founders, freelancers and small teams who run their work from Gmail or Google Workspace and get more mail than they can sort by hand: client mail, invoices and receipts, newsletters, cold pitches, and threads waiting on a reply.',
  },
  {
    question: 'Does MailPrism work with Gmail?',
    answer:
      "Yes. MailPrism works with Gmail and Google Workspace accounts only. You connect through Google's own sign-in window (OAuth), so MailPrism never sees your Google password, and Google has verified MailPrism's access to Gmail. Outlook and Microsoft 365 accounts aren't supported.",
  },
  {
    question: 'Does MailPrism read my email with AI?',
    answer:
      "Only on a paid plan, yours or your team's, and only while AI processing is allowed. On Personal, Pro and Team it's on unless you turn it off in Settings, Privacy, AI Data Processing. While it's on, an email's subject, sender, recipients and body text are sent to Google Gemini, with OpenAI as the fallback, and by their terms the providers don't use it to train their models, except that Google may use it to train the tools that catch abuse of its AI. On the Free plan, no AI reads your mail, unless you're a member of a team workspace whose owner is on a paid plan: then you use that team's AI.",
  },
  {
    question: 'How much does MailPrism cost?',
    answer:
      'MailPrism has a Free plan and three paid plans, priced in US dollars. Personal is $12 a month, or $9 a month billed yearly. Pro is $24 a month, or $19 a month billed yearly. Team is $22 a seat a month, or $18 a seat a month billed yearly, for 2 to 25 seats.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      "Yes. Free costs nothing and needs no card. It runs up to 3 rules of your own and three built-in filters (promotions, social notifications and newsletters) on 1 Gmail account and 500 emails a month, with no AI. AI sorting, AI-written replies and a reply list that fills itself with mail from people you've written to before start on Personal, while AI processing is allowed; on Free, your own rules (with Track Response Needed) and Track add conversations to the reply list. A Free member of a team workspace whose owner is on a paid plan uses that team's AI. If Personal is your first paid plan, the first 7 days are free, with no card.",
  },
  {
    question: 'Can I sign up today?',
    answer:
      "Yes. Anyone can sign up, with Google or an email address, and your account starts on the Free plan, with no card. If Personal is your first paid plan, the first 7 days are free, with no card, and its AI is included. If Pro or Team is your first paid plan, it starts with 7 free days too, but needs a card. You get the free days once.",
  },
  {
    question: 'Is my data safe with MailPrism?',
    answer:
      "MailPrism connects through Google OAuth and never sees or stores your Google password, and your Gmail access tokens are stored encrypted. You can turn AI off at any time, export your main account data as JSON, delete your account, or remove MailPrism's access from your Google account.",
  },
];

/** A list price, in US dollars, as the plans page states it. */
interface PlanPrice {
  name: string;
  price: string;
  /** Per seat (Team). */
  perSeat?: boolean;
  /** Billed yearly: the price is the monthly equivalent. */
  yearly?: boolean;
}

export const PRICES: readonly PlanPrice[] = [
  {name: 'Free', price: '0'},
  {name: 'Personal, billed monthly', price: '12'},
  {name: 'Personal, billed yearly', price: '9', yearly: true},
  {name: 'Pro, billed monthly', price: '24'},
  {name: 'Pro, billed yearly', price: '19', yearly: true},
  {name: 'Team, billed monthly', price: '22', perSeat: true},
  {name: 'Team, billed yearly', price: '18', perSeat: true, yearly: true},
];

function offer(p: PlanPrice) {
  const description = [
    p.price === '0' ? 'No card needed' : `$${p.price} a month${p.perSeat ? ' per seat' : ''}`,
    p.yearly ? `billed yearly ($${Number(p.price) * 12}${p.perSeat ? ' a seat' : ''} a year)` : null,
    p.perSeat ? '2 to 25 seats' : null,
  ]
    .filter(Boolean)
    .join(', ');
  return {
    '@type': 'Offer',
    name: p.name,
    price: p.price,
    priceCurrency: 'USD',
    description,
    url: 'https://mailprism.ai/pricing',
  };
}

export const aboutStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'MailPrism',
      url: 'https://mailprism.ai',
      description:
        'An email assistant for Gmail and Google Workspace: rules that run on new mail, AI sorting, reply tracking and AI-written replies.',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Email productivity',
      operatingSystem: 'Web browser',
      featureList: [
        'Rules that label, archive, star, forward, reply to or unsubscribe from matching mail',
        'Built-in filters for newsletters, promotions and social notifications on every plan; for receipts and updates, and cold outreach, on paid plans with AI processing allowed',
        'Reply tracking: which conversations need your reply and which are waiting on someone else (every plan; AI adds new mail from people you\u2019ve written to before on paid plans, and for Free members of a paid team, while AI processing is allowed)',
        'AI sorting by category, urgency and sentiment (paid plans, and Free members of a paid team, while AI processing is allowed)',
        'AI-written replies: drafts that you edit before sending, or replies that a rule you set up sends for you (paid plans, and Free members of a paid team, while AI processing is allowed)',
        'Several Gmail accounts in one app',
      ],
      offers: PRICES.map(offer),
      // The site-wide Organization (src/seo/brand.ts), by reference: one per page.
      publisher: {'@id': ORGANIZATION_ID},
    },
    {
      '@type': 'FAQPage',
      url: ABOUT_URL,
      mainEntity: FAQ.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {'@type': 'Answer', text: entry.answer},
      })),
    },
  ],
} as const;

/** The JSON for the page's <script type="application/ld+json">, safe to inline in HTML. */
export function structuredDataJson(): string {
  return JSON.stringify(aboutStructuredData).replace(/</g, '\\u003c');
}
