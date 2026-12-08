## Endpoint contract

---

- **Router and methods:** [App Router route handler or Pages Router API route]
- **Request:** [Params, query, headers, body schema, and size limits]
- **Response:** [Status codes, headers, body, and error schema]
- **Access and runtime:** [Authentication, authorization, Node.js or Edge dependencies]

# To Do

---

## 1. HTTP and validation

---

- [ ] Handler exports/signature match the selected router and installed Next.js version.
- [ ] Supported methods and unsupported-method responses are deliberate.
- [ ] Params, body, content type, and external values are validated at the boundary.
- [ ] Status codes, response schema, and headers match the documented contract.
- [ ] Authentication and resource-level authorization precede protected reads or writes.
- [ ] Cookie-authenticated mutations handle cross-origin and request-forgery risks appropriately.

## 2. Reliability and runtime

---

- [ ] Cache behavior and private-response isolation are explicit rather than assumed from framework defaults.
- [ ] Errors do not expose secrets, stack traces, or sensitive payloads.
- [ ] Runtime dependencies are compatible with the configured deployment target.
- [ ] Timeouts, request cancellation, idempotency, and rate limits are defined as needed.
- [ ] Streaming, webhooks, and raw-body verification are checked only if implemented.
- [ ] Database resources and transactions are released on failure.

## 3. Verification

---

- [ ] Isolated tests cover valid/invalid requests, authorization, status codes, and failure bodies.
- [ ] Running-app checks verify actual HTTP routing, headers, cookies, and runtime behavior.
- [ ] Examples show the request and response without real credentials.
