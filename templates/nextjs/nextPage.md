## Page contract

---

- **Route and router:** [App Router or Pages Router; dynamic segments and query parameters]
- **Rendering:** [Server/client boundary, runtime, and freshness requirements]
- **Access and data:** [Required identity, authorization, and data sources]
- **Outcomes:** [Content, loading, missing resource, redirect, and failure]

# To Do

---

## 1. Routing and server boundaries

---

- [ ] Route exports and parameter access match the installed Next.js version and router.
- [ ] Dynamic params and search values are validated before use.
- [ ] App Router pages remain Server Components unless client behavior requires a boundary.
- [ ] Pages Router data-loading APIs are not mixed into App Router routes.
- [ ] Secrets and server-only modules cannot enter client bundles.
- [ ] Authentication and resource authorization run before protected data is returned.

## 2. Data and user experience

---

- [ ] Cache scope, freshness, revalidation, and personalized data isolation are explicit.
- [ ] Independent data loads avoid unnecessary waterfalls.
- [ ] Loading boundaries, errors, redirects, and not-found outcomes use the selected router's mechanisms.
- [ ] Metadata, canonical URLs, and indexing behavior match the page's visibility.
- [ ] Semantic headings, keyboard navigation, responsive layout, and accessible feedback are verified.
- [ ] Client hydration is deterministic and browser APIs stay within client-safe code.

## 3. Verification

---

- [ ] Tests cover validated inputs, permitted/denied access, empty/error data, and visible results.
- [ ] Running-app checks cover direct URLs, client navigation, refresh, metadata, and hydration.
- [ ] Examples identify the router, runtime, and data/cache assumptions.
