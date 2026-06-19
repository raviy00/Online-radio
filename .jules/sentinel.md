## 2024-06-19 - [Missing Global Security Headers in Next.js config]
**Vulnerability:** The application was missing basic security headers (like X-Frame-Options, Strict-Transport-Security, Permissions-Policy) in `next.config.ts`, making it more susceptible to clickjacking, XSS, and insecure transport.
**Learning:** The default `next.config.ts` template does not include security headers by default. It must be explicitly configured using the `headers()` async function.
**Prevention:** Ensure any new Next.js projects start with a baseline configuration of global security headers to implement defense-in-depth from the start.
