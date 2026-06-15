## 2026-06-15 - [Add Security Headers]
**Vulnerability:** Missing standard HTTP security headers (HSTS, X-Frame-Options, X-Content-Type-Options, etc.)
**Learning:** Next.js requires these to be explicitly configured in `next.config.ts`. They provide defense-in-depth protection against common web vulnerabilities like XSS, Clickjacking, and MIME-sniffing.
**Prevention:** Always ensure standard security headers are applied to all routes.
