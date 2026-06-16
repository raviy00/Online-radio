## 2024-06-16 - Next.js Security Headers Initialization
**Vulnerability:** Missing default HTTP security headers (CSP, X-Frame-Options, HSTS, Permissions-Policy, etc.).
**Learning:** Next.js projects initialized without specific headers configurations may leave applications exposed to attacks like clickjacking and MIME-sniffing.
**Prevention:** Always define default security headers in `next.config.ts` for any new project or when performing a baseline security audit.
