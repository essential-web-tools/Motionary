# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of Motionary seriously. If you discover a security vulnerability, please follow these steps:

### How to Report

1. **DO NOT** create a public GitHub issue for the vulnerability
2. Email your findings to: [security@motionary.dev](mailto:security@motionary.dev) (or open a draft security advisory on GitHub)
3. Include as much information as possible:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### What to Expect

- We will acknowledge receipt of your report within 48 hours
- We will investigate and confirm the vulnerability within 7 days
- We will keep you informed of our progress
- We aim to resolve critical vulnerabilities within 30 days

### Disclosure Policy

- We will notify you when the vulnerability is fixed
- We request that you do not publicly disclose the vulnerability until we have released a patch
- We will credit you in our security advisories (unless you prefer to remain anonymous)

## Security Best Practices for Users

When using Motionary:

1. Always use the latest version
2. Validate any user-provided data before passing it to animation functions
3. Be cautious with dynamic selectors from untrusted sources
4. Review our source code for security-sensitive operations

## Known Limitations

Motionary is designed to be a client-side animation library. Be aware:

- Animations run in the browser context
- Avoid animating sensitive user data
- Consider `prefers-reduced-motion` for accessibility

Thank you for helping keep Motionary secure!
