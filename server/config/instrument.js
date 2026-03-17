// Initialize Sentry for error tracking (optional for production apps)

import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN || "",
  tracesSampleRate: 1.0,
});

console.log("✅ Sentry Initialized");