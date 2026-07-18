export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "Ringcue",
  tagline: "Every customer, called at the right cue.",
  description: "AI-powered voice agents that proactively call your customers — confirmations, verifications, updates — at any scale.",
  domain: process.env.NEXT_PUBLIC_APP_DOMAIN || "ringcue.ai",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  cookieName: "rc-token",
  storeKey: "rc-auth",
} as const;
