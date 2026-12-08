## Service contract

---

- **Responsibility:** [External system or application capability]
- **Operations:** [Inputs, outputs, side effects, and identity requirements]
- **Failures:** [Typed outcomes, timeouts, retries, and cancellation]
- **Lifetime:** [Per call, per user/request, or shared; disposal requirements]

# To Do

---

## 1. Boundaries and data

---

- [ ] Public operations and external data shapes are typed and validated.
- [ ] Authentication and authorization are enforced at the trusted boundary.
- [ ] Configuration and credentials stay outside source code and client bundles.
- [ ] Missing resources, empty results, and errors are distinguished.
- [ ] Serialization, dates, numeric precision, and pagination match the external contract.

## 2. Reliability and performance

---

- [ ] Timeouts, cancellation, and retry eligibility are defined where I/O is used.
- [ ] Retrying non-idempotent operations cannot accidentally duplicate effects.
- [ ] Concurrent requests and stale results have defined behavior.
- [ ] Cache scope, invalidation, and user isolation are explicit if caching is used.
- [ ] Resources are released and logs redact credentials and sensitive payloads.
- [ ] Batching and concurrency limits reflect measured workload needs.

## 3. Testing and documentation

---

- [ ] Isolated tests mock the external boundary, not the service's internal decisions.
- [ ] Tests cover successful responses, malformed data, failures, and retry/cancel behavior if supported.
- [ ] Setup, caller responsibilities, and error contracts are documented with examples.
