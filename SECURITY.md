# Security Policy

## Supported Versions

Only the latest deployed version of this portfolio at
[alvinmerano-pf.vercel.app](https://alvinmerano-pf.vercel.app/) is supported.

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it
privately. **Do not open a public GitHub issue for security problems.**

- **Email:** amerano@informatics.com.ph
- **Subject line:** `SECURITY: <short description>`

Please include:

1. A description of the vulnerability and its potential impact.
2. Steps to reproduce (URLs, payloads, screenshots, or a minimal PoC).
3. The affected component (file path, route, or endpoint) if known.
4. Your suggested remediation, if any.

### What to expect

- Acknowledgement within **72 hours**.
- An initial assessment and severity rating within **7 days**.
- A fix or mitigation timeline communicated after assessment.
- Public credit in the commit or release notes, if you wish.

## Scope

In scope:

- The deployed site at `alvinmerano-pf.vercel.app`.
- Source code in this repository.
- The contact form (EmailJS integration) and any client-side handling of user
  input.

Out of scope:

- Third-party services (Vercel, GitHub, EmailJS) — report those to the
  respective vendors.
- Social engineering, physical attacks, or denial-of-service testing.
- Issues requiring a rooted/jailbroken device or a man-in-the-middle position
  the attacker already controls.

## Secrets and Credentials

This repository must never contain real secrets. The `.env.local` file is
gitignored and only `.env.example` (with placeholder values) is tracked.

If you believe a secret has been committed:

1. Report it via the email above immediately.
2. Do not include the secret in the report — reference the commit SHA and file
   path only.

The EmailJS public key shipped in the client bundle is **intentionally public**
and is restricted by allowed-origin configuration on the EmailJS side.
