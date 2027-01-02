import React, {type ReactNode} from 'react';
import {STARTER_PACK, trackFilterDownload} from './track';

/**
 * A plain link to the starter pack, so it downloads without JavaScript or GA4
 * too. Each click is counted in GA4 where the visitor's choice allows it
 * (track.ts).
 */
export default function StarterPackLink({children}: {children: ReactNode}) {
  return (
    <a
      href={STARTER_PACK.href}
      download={STARTER_PACK.fileName}
      onClick={() => trackFilterDownload(STARTER_PACK.filterCount)}
    >
      {children}
    </a>
  );
}
