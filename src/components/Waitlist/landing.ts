/**
 * Client module (docusaurus.config.ts): runs once when the help site loads in
 * the browser, before any route change, and keeps the utm tags of the address
 * the visitor landed on, in memory only, for the waitlist form's attribution.
 */
import {rememberLanding} from './join.ts';

if (typeof window !== 'undefined') rememberLanding(window.location.search);
