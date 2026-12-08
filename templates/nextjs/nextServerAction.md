## Server action contract

---

- **Mutation:** [Inputs, return shape, and side effects]
- **Caller:** [Form, client event, or server caller and pending-state ownership]
- **Trust boundary:** [Authentication, resource authorization, and validation]
- **After completion:** [Revalidation, redirect, errors, and retry behavior]

# To Do

---

## 1. Server boundary

---

- [ ] Uses the installed Next.js version's server-action conventions and async exports.
- [ ] Treats all action arguments and FormData as untrusted input.
- [ ] Rechecks authentication and resource authorization inside every action.
- [ ] Keeps secrets and server-only dependencies out of client-visible values.
- [ ] Returned values follow the supported serialization contract.

## 2. Mutation and recovery

---

- [ ] Field errors and expected business failures have a typed caller-visible result.
- [ ] Unexpected errors are reported without exposing sensitive details.
- [ ] Duplicate submissions and retries cannot unintentionally duplicate the mutation.
- [ ] Transactions preserve consistency if part of the work fails.
- [ ] Revalidation targets the affected data or routes without leaking another user's state.
- [ ] Redirect control flow is not accidentally swallowed by a broad error handler.
- [ ] Callers display pending/failure feedback and retain appropriate input.
- [ ] Progressive enhancement is checked if this action is used by a form that requires it.

## 3. Verification

---

- [ ] Tests cover validation, denied access, successful mutation, and rollback/error paths.
- [ ] Running-app checks cover form invocation, revalidation, redirects, and duplicate submissions.
- [ ] Caller responsibilities and result examples are documented.
