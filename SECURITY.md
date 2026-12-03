# Security assessment — 2026-12-03

Status: fixes validated locally on `fix/security-hardening`. Production publication is pending; the live domains still serve the preceding release until this branch is deployed. This is a scoped source/dependency/configuration assessment, not proof that every vulnerability has been eliminated.

## Scope and architecture

Reviewed the tracked application, dependency lockfile, forms, routes, metadata/JSON-LD, external links and Next.js configuration. Applied the installed OWASP API Security Top 10 skill to the actual surface. Live checks were limited to HEAD requests on the two hotel domains and a read-only Vercel firewall lookup. No brute force, exploit payloads, destructive requests, load tests, provider message sends, or third-party attacks were performed.

This is a mostly prerendered Next.js App Router site. No accounts, authentication, database, payments, upload handler, custom booking API or Server Actions exist. The sole application route handler is static `/llms.txt`; booking forms validate dates and guest counts, then navigate to the fixed hotel's WhatsApp URL with URL-encoded text. There is also the framework's public image optimizer. No `use cache` functions were found; the production Server Action manifest has no registered actions.

## Findings and disposition

| Finding | Evidence / applicability | Change |
| --- | --- | --- |
| Dependency advisories — critical package flags | Initial npm audit reported 9 affected packages: 2 critical and 7 moderate. These are package advisories, not nine demonstrated exploits. | Next and eslint-config-next 16.3.8 → 16.4.5; compatible transitive fixes, lockfile updated. Final audit: 0 known vulnerabilities. Raw reports: `docs/security/npm-audit-before.json` and `npm-audit-after.json`. |
| Next.js vulnerable-version advisories | Next was flagged for SVG optimization RCE, Server Action DoS, typed-array cache RCE and cache/header advisories. Current code has no Server Actions, Edge handlers, response proxying or `use cache`; original sharp was already 0.35.5 (vendor workaround for SVG RCE). These prerequisites limit current applicability; no RCE was demonstrated. | Upgrade framework anyway, keep sharp 0.35.5; restrict optimizer to known local raster paths. |
| Windows toolchain command injection advisory | cross-spawn 7.0.6, transitively used by development tooling; Windows batch execution conditions do not describe the Vercel deployment or this macOS checkout. | Updated to 7.1.2. |
| Moderate toolchain advisories | TypeScript ESLint's minimatch dependency appeared in the initial report. | Compatible audit fix; nested minimatch now 11.0.10. |
| Missing defensive headers — medium hardening gap | Both public homepages lacked CSP, X-Frame-Options and X-Content-Type-Options at baseline. This alone does not prove XSS or account compromise. | CSP, DENY framing, nosniff, strict-origin referrer policy, restricted browser permissions and same-origin opener policy for all routes. |
| Broad default local image optimizer surface — low hardening gap | Original config did not restrict local source paths. Remote hosts were already disallowed by default. No SSRF was demonstrated. | Only `/images/*.webp` without source query strings; no remote patterns, SVG, local-IP access or redirects; quality 75 and finite width list. |

## OWASP API Security Top 10 coverage

| Category | Result |
| --- | --- |
| API1 Object authorization | Not applicable to current site: no authenticated records or object API. |
| API2 Authentication | No login/session implementation to test. Vercel/GitHub account MFA and access reviews are outside this assessment. |
| API3 Object-property authorization | No object update endpoints, database responses or mass assignment. |
| API4 Resource consumption | Image inputs narrowed; rejected source/quality/width requests tested locally. No load test or rate-limit guarantee. Vercel reports default firewall, no custom policy. |
| API5 Function authorization | No admin or privileged application endpoint found. |
| API6 Sensitive business flows | No server-side booking mutation or payment. Homepage POST rejected. WhatsApp delivery/account security is external and untested. |
| API7 SSRF | No application fetch/proxy accepting visitor URLs. Framework image optimizer rejects external URLs in local integration checks. No metadata/internal-host probes sent to production. |
| API8 Misconfiguration | Headers improved and tested locally; production HTTPS/HSTS confirmed. |
| API9 Inventory | Static pages and `/llms.txt` inventoried; unknown room/blog slugs reject. No shadow API found in tracked source. |
| API10 Unsafe API consumption | No runtime third-party API consumed; external URLs are fixed application constants. |

## Other checks

- Source review found no visitor-controlled raw HTML, eval, command execution or database query. JSON-LD serialization escapes `<`; page content uses React escaping. Forms have no server-side authority to bypass; client validation must not be reused as authorization if a real booking backend is introduced.
- External `target="_blank"` review links use `noopener noreferrer`. WhatsApp parameters use URLSearchParams, not string concatenation of visitor URLs.
- Pattern scan of 71 tracked files found no private-key/token signatures. Git filename history contained only `.env.example`, not tracked real environment/private-key files. This is not a complete historical secret audit. `.vercel/` now ignored as an additional precaution.
- Live HEAD checks: `/.env`, `/.git/config`, `/package.json` each returned 404 on both `.com` and `.kg` (six checks). No secret file bodies were downloaded.
- Baseline live homepages returned 200 with valid TLS and HSTS `max-age=63072000`. Public static HTML had `Access-Control-Allow-Origin: *`; without credentials or private data this is not treated as an authenticated-data CORS leak.

## Verification

- `npm run lint`, `npm run typecheck`, `npm test`: passed (4 booking tests).
- Production build: passed on Next 16.4.5; pages remain prerendered.
- `node scripts/check-security.mjs`: 19 local integration checks passed against port 3114. Checks cover headers across five page/route types, inaccessible project files and invalid content slugs, valid optimized image, six invalid image requests and rejected homepage POST.
- Browser on the local production build: hydration, gallery open/close, deferred booking form, calendar opening and date selection work. Error log was empty, including no CSP errors in these flows. No external WhatsApp message sent.

## Remaining limitations

CSP permits inline scripts/styles because static Next.js hydration and existing component styles require them. It blocks external origins and eval in production, but is not a strict nonce/hash CSP and must not be described as complete inline-XSS prevention. A strict nonce policy would require dynamic rendering or a carefully maintained static hash pipeline; it was not introduced during this audit.

No custom WAF/rate-limit policy was added and DDoS resistance was not measured. No hosting infrastructure exploit test, full Git history secret scan, physical-device audit or account permission/MFA audit was performed. Zero npm advisories is a dated registry result, not a guarantee against unknown vulnerabilities. Run audits again before future releases and after adding APIs, uploads, accounts or payments.

## Primary references

- Next.js CSP/static rendering guidance: https://nextjs.org/docs/app/guides/content-security-policy
- Image allowlists/security options: https://nextjs.org/docs/app/api-reference/components/image
- SVG optimizer advisory and sharp workaround: https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw
- Cache typed-array RCE conditions: https://github.com/vercel/next.js/security/advisories/GHSA-673q-mjm6-r5xr
- Server Action DoS conditions: https://github.com/advisories/GHSA-p3m5-59mp-jv5r
- Windows cross-spawn advisory: https://github.com/advisories/GHSA-ghv9-86vm-4v8m
