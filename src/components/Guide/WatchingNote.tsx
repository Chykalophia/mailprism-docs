import React from 'react';
import Link from '@docusaurus/Link';
import styles from './guide.module.css';

/**
 * The one line for people who still have "Watch first" on, wherever a page
 * tells them to switch a rule on or says what a rule will do. The words are the
 * app's (app/(wa)/(dashboard)/watching-banner.tsx). Change them here and in
 * WATCHING_NOTE in src/llms/build.ts; watch-first.test.ts compares the two.
 */
export default function WatchingNote() {
  return (
    <p className={styles.watchingNote}>
      <strong>New to MailPrism?</strong> If the dashboard says{' '}
      <Link to="/getting-started/dashboard#while-mailprism-is-only-watching">MailPrism is only watching</Link>, press{' '}
      <strong>Start sorting</strong> there first. Until then, your rules only list what they would do.
    </p>
  );
}
