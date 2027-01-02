import React, {useId} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {START_FREE, pageSlug, signupUrl, startFreeCopy, toAudience} from './copy';
import styles from './styles.module.css';

/**
 * A short box with one link to the app's sign-up page, tagged with the page it
 * sits on. Put it where the reader has just finished the task, usually right
 * after <DoneWhen>: <StartFree />, or <StartFree audience="user" /> on a page
 * whose steps need MailPrism.
 */
export default function StartFree({audience}: {audience?: string}) {
  const {metadata} = useDoc();
  const {title, lead} = startFreeCopy(toAudience(audience));
  const titleId = `${useId()}-title`;

  return (
    <section className={styles.box} aria-labelledby={titleId}>
      <h3 id={titleId} className={styles.title}>
        {title}
      </h3>
      <p className={styles.lead}>{lead}</p>
      <p className={styles.cta}>
        <a className={styles.button} href={signupUrl(pageSlug(metadata.id))}>
          {START_FREE}
        </a>
      </p>
    </section>
  );
}
