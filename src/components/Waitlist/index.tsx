import React, {type FormEvent, useEffect, useId, useRef, useState} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {useLocation} from '@docusaurus/router';
import Icon from '@site/src/components/Icon';
import {sendAnalyticsEvent} from '@site/src/analytics/events';
import {
  LEAD_EVENT,
  MAIL_PROVIDER_OPTIONS,
  type JoinResult,
  attributionFor,
  joinWaitlist,
  leadEventParams,
  pageSlug,
  siteSignupUrl,
} from './join';
import styles from './styles.module.css';

const PRIVACY_URL = 'https://mailprism.ai/privacy';

// Said only to a visitor who picked Outlook or Microsoft 365, as on the app's
// and the marketing site's forms. It thanks them and promises no Outlook
// support or date.
const OUTLOOK_THANKS =
  'MailPrism works with Gmail only today. Thanks for telling us you use Outlook: it shows us who\u2019s waiting.';

function errorText(result: Exclude<JoinResult, 'joined'>): string {
  switch (result) {
    case 'invalid':
      return 'That email address doesn\u2019t look right. Check it and try again.';
    case 'closed':
      return 'The waitlist isn\u2019t taking new signups right now.';
    case 'busy':
      return 'Too many tries from here. Wait a minute and try again.';
    case 'failed':
      return 'Your address couldn\u2019t be saved here.';
  }
}

/**
 * A short, free waitlist form for the help site's builder, recipes and guides.
 * Put it where the reader has just finished the task, usually right after
 * <DoneWhen>: <JoinWaitlist />. It counts each signup under the page it sits
 * on (join.ts). Nothing the visitor types goes to analytics.
 */
export default function JoinWaitlist() {
  const {metadata} = useDoc();
  const {pathname} = useLocation();
  const slug = pageSlug(metadata.id);

  const [email, setEmail] = useState('');
  const [mailProvider, setMailProvider] = useState('');
  // Honeypot: hidden from people, filled in by form-filling bots.
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'joined' | Exclude<JoinResult, 'joined'>>('idle');

  const id = useId();
  const emailId = `${id}-email`;
  const errorId = `${id}-error`;
  const mailId = `${id}-mail`;
  const mailHintId = `${id}-mail-hint`;
  const titleId = `${id}-title`;
  const doneRef = useRef<HTMLDivElement>(null);

  // Success replaces the form; move focus to the message so keyboard and
  // screen reader users stay where they were.
  useEffect(() => {
    if (status === 'joined') doneRef.current?.focus();
  }, [status]);

  const failed = status !== 'idle' && status !== 'sending' && status !== 'joined';

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || status === 'sending') return;
    // A bot filled the hidden field: look done, save nothing.
    if (website) {
      setStatus('joined');
      return;
    }
    setStatus('sending');
    const result = await joinWaitlist(email, attributionFor(slug, pathname, window.location.search), {
      mailProvider,
    });
    if (result === 'joined') sendAnalyticsEvent(LEAD_EVENT, leadEventParams(slug));
    setStatus(result);
  }

  return (
    <section className={styles.box} aria-labelledby={titleId}>
      <p className={styles.label}>
        <Icon name="mail" size={15} />
        Free waitlist
      </p>
      <h3 id={titleId} className={styles.title}>
        Get your invite to MailPrism
      </h3>
      <p className={styles.lead}>
        MailPrism connects to your Gmail, runs your rules on new mail, and keeps track of the emails
        waiting on a reply. Joining the waitlist is free, with no card. We&rsquo;ll email
        you when your invite is ready, and tell you about the launch offers then.
      </p>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {status === 'joined'
          ? `You\u2019re on the list. We\u2019ll email you when your invite is ready.${
              mailProvider === 'microsoft' ? ` ${OUTLOOK_THANKS}` : ''
            }`
          : ''}
      </p>

      {status === 'joined' ? (
        <div ref={doneRef} tabIndex={-1} className={styles.done}>
          <Icon name="check" size={18} />
          <div>
            <p className={styles.doneTitle}>You&rsquo;re on the list.</p>
            <p className={styles.doneText}>We&rsquo;ll email you when your invite is ready.</p>
            {mailProvider === 'microsoft' && <p className={styles.doneText}>{OUTLOOK_THANKS}</p>}
          </div>
        </div>
      ) : (
        <form id="mp-waitlist" name="waitlist" className={styles.form} onSubmit={onSubmit}>
          {/* Honeypot: off screen, out of the tab order, hidden from assistive tech. */}
          <div aria-hidden="true" className={styles.honeypot}>
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>
          </div>

          <div className={styles.row}>
            <div className={styles.emailField}>
              <label htmlFor={emailId} className={styles.fieldLabel}>
                Email address
              </label>
              <input
                id={emailId}
                className={styles.input}
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                aria-invalid={failed || undefined}
                aria-describedby={failed ? errorId : undefined}
                disabled={status === 'sending'}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (failed) setStatus('idle');
                }}
              />
            </div>
            <button type="submit" className={styles.button} disabled={status === 'sending'}>
              {status === 'sending' ? 'Joining\u2026' : 'Join the waitlist'}
            </button>
          </div>

          <div className={styles.mailField}>
            <label htmlFor={mailId} className={styles.fieldLabel}>
              Which mail do you use? (optional)
            </label>
            <select
              id={mailId}
              className={styles.select}
              name="mailProvider"
              value={mailProvider}
              aria-describedby={mailHintId}
              disabled={status === 'sending'}
              onChange={(e) => setMailProvider(e.target.value)}
            >
              {MAIL_PROVIDER_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p id={mailHintId} className={styles.hint}>
              MailPrism works with Gmail today. If yours is Outlook or Microsoft 365, tell us so we know
              who&rsquo;s waiting.
            </p>
          </div>
        </form>
      )}

      <div id={errorId} role="alert" className={styles.error}>
        {failed && (
          <p>
            {errorText(status)}{' '}
            {(status === 'failed' || status === 'closed') && (
              <a href={siteSignupUrl(slug)}>
                {status === 'failed' ? 'Join on mailprism.ai instead' : 'See MailPrism on mailprism.ai'}
              </a>
            )}
          </p>
        )}
      </div>

      <p className={styles.privacy}>
        We use your address for your invite and won&rsquo;t add you to our newsletter unless you ask.{' '}
        <a href={PRIVACY_URL}>Privacy Policy</a>
      </p>
    </section>
  );
}
