const trimSlash = (value) => value.replace(/\/+$/, "");

function getAllowedOrigins() {
  return [
    process.env.SITE_DOMAIN,
    process.env.CLIENT_ORIGIN,
    "https://zap-shift-4ff10.web.app",
    "https://zap-shift-4ff10.firebaseapp.com",
    "https://zap-shift-client-rho.vercel.app",
    "http://localhost:5173",
    "http://localhost:4173",
  ]
    .filter(Boolean)
    .map(trimSlash);
}

// Pick the site Stripe should send the user back to: the site the payment
// started from when it is one we trust, otherwise SITE_DOMAIN.
function resolveClientOrigin(requestOrigin, fallback) {
  if (requestOrigin) {
    const origin = trimSlash(requestOrigin);
    if (getAllowedOrigins().includes(origin)) {
      return origin;
    }
  }
  return fallback;
}

module.exports = { getAllowedOrigins, resolveClientOrigin };
