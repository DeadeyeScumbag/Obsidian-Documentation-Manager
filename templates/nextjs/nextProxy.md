## Request interception contract

---

- **Convention:** [Proxy or middleware for the installed Next.js version]
- **Scope:** [Matchers and supported routes]
- **Behavior:** [Redirect, rewrite, request or response modification]

# To Do

---

## Behavior and verification

---

- [ ] File naming, runtime, matcher syntax, and exports match the installed Next.js version.
- [ ] Redirects validate external input and cannot create loops or unsafe destinations.
- [ ] Authentication checks do not replace authorization at protected data boundaries.
- [ ] Tests cover matched and excluded routes, redirects, and failures.
