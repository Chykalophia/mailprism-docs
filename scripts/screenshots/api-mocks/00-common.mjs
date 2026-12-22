import { GMAIL_ACCOUNT_ID, USER } from "../persona.mjs";

export default {
  // The sidebar's name and Gmail status. Must come before "/api/gmail-accounts/*" (inbox.mjs).
  "/api/gmail-accounts/connection-summary": { name: USER.name, email: USER.email, accounts: [{ id: GMAIL_ACCOUNT_ID, gmailEmail: USER.email, needsReauth: false }] },
  "/api/ai/health": { success: true, available: true, providers: { openai: "available", anthropic: "available" }, message: "All AI providers available" },
  "/api/settings/safety": { success: true, data: {} },
};
