## 2024-06-20 - Missing Global Security Headers
**Vulnerability:** The application was missing basic security headers (e.g., `X-Content-Type-Options`, `X-Frame-Options`), leaving it vulnerable to clickjacking and MIME-type sniffing.
**Learning:** These headers must be manually configured in Next.js via the `headers` async function in `next.config.ts`; they are not applied by default.
**Prevention:** Always verify `next.config.ts` includes a comprehensive global `headers` configuration for new Next.js projects to establish a secure baseline.
