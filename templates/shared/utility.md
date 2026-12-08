## Function contract

---

- **Purpose:** [Transformation or calculation]
- **Inputs and output:** [Accepted ranges, units, defaults, and return shape]
- **Purity:** [Mutation and side effects, or none]
- **Invalid inputs:** [Rejected values, errors, and boundary behavior]

# To Do

---

## 1. Correctness

---

- [ ] Name and types describe one focused operation.
- [ ] Empty, missing, zero, negative, and out-of-range values are handled as applicable.
- [ ] Inputs are not mutated unless mutation is explicitly part of the contract.
- [ ] Ordering, duplicate handling, and equality rules are defined for collection utilities.
- [ ] Text utilities account for Unicode and locale only where required by their contract.
- [ ] Numeric/date utilities document precision, units, time zones, and invalid values as applicable.
- [ ] Output is deterministic unless an explicit dependency such as a clock or random source is supplied.

## 2. Reliability and testing

---

- [ ] Errors are explicit rather than replaced with misleading empty or successful results.
- [ ] Runtime and memory growth are suitable for representative input sizes.
- [ ] Tests cover meaningful examples and boundary cases without external state.
- [ ] Invariants such as round trips or idempotence are tested when part of the contract.
- [ ] Examples, exported types, and caller expectations match the implementation.
