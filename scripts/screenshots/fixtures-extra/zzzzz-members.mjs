// What the live app reads since 30 December 2026: the workspace with each membership, whether a
// mailbox is still connected, and the reason a nudge ended.
import { USER_ID, WORKSPACE_ID } from "../persona.mjs";
import base from "../fixtures.mjs";
import settings from "./settings.mjs";
const ws = base.tables.workspaces[0];
export default { tables: {
  workspace_members: [{ ...base.tables.workspace_members[0], workspaces: { ...ws, deleted_at: null } }],
  gmail_accounts: base.tables.gmail_accounts.map((a) => ({ ...a, has_oauth_tokens: true })),
  active_nudges: settings.tables.active_nudges.map((n) => n.completion_reason === "recipient_replied" ? { ...n, completion_reason: "reply_received" } : n),
} };
