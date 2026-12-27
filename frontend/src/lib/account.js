// ACCOUNT SERVICE — integration point, NOT CONNECTED.
// Shopify: Customer Account API (new accounts) or classic customer forms ({% form 'customer_login' %}, 'create_customer',
// 'recover_customer_password', 'reset_customer_password', 'customer_address'). Replace `request` with real calls.
export const ACCOUNT_CONNECTED = false;

export class AccountNotConnected extends Error {
  constructor() {
    super("Customer accounts aren’t connected yet. This screen is a preview of the final flow.");
    this.name = "AccountNotConnected";
  }
}

export async function accountRequest(action, payload) { // eslint-disable-line no-unused-vars
  await new Promise((r) => setTimeout(r, 500)); // brief loading state for the preview; remove when connected
  throw new AccountNotConnected();
}

export const passwordIssue = (p) => (p.length < 8 ? "Use at least 8 characters." : !/[0-9]/.test(p) || !/[A-Za-z]/.test(p) ? "Use letters and at least one number." : "");
