## Dialog contract

---

- **Opening and ownership:** [Trigger, controlled state, and content]
- **Actions:** [Confirm, cancel, pending work, and failure]
- **Dismissal:** [Escape, close control, backdrop, and unsaved changes]
- **Focus:** [Initial focus and return target]

# To Do

---

## 1. Semantics and focus

---

- [ ] Uses native dialog behavior or an established accessible dialog component.
- [ ] Has an accessible name and a description only when useful.
- [ ] Modal content contains focus while underlying content is inert.
- [ ] Initial focus is intentional and focus returns to a sensible trigger on dismissal.
- [ ] Escape and backdrop handling follow the documented dismissibility contract.
- [ ] Portal placement and nested overlays do not break focus or stacking.

## 2. State and layout

---

- [ ] Open/close requests and callbacks do not fire twice for one user action.
- [ ] Pending, failed, and destructive actions have clear outcomes.
- [ ] Scroll locking is restored on close/unmount without disturbing another active overlay.
- [ ] Long content and narrow viewports keep actions reachable at browser zoom.
- [ ] Animations respect reduced motion and do not delay access to essential controls.

## 3. Verification

---

- [ ] Tests cover opening, dismissal, actions, and accessible names.
- [ ] Real-browser checks cover Tab/Shift+Tab, Escape, focus restoration, inert content, and scrolling.
- [ ] Examples document controlled visibility and caller-owned actions.
