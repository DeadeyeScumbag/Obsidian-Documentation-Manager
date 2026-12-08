## Screen contract

---

- **Route and parameters:** [Entry points, validated params, and required session]
- **Data and state:** [Loading ownership, refresh, persistence, and reset]
- **Navigation:** [Back, deep links, focus/blur, and unsaved changes]
- **Platforms:** [Supported native platforms and platform-specific behavior]

# To Do

---

## 1. Route and lifecycle

---

- [ ] Route parameters and externally supplied deep-link values are validated.
- [ ] Authentication and access checks occur before restricted data is exposed.
- [ ] Focus-based subscriptions distinguish screen blur from component unmount.
- [ ] Back navigation, repeated visits, and restored navigation state behave predictably.
- [ ] Unsaved changes and destructive actions have a defined recovery or confirmation flow.

## 2. Content and usability

---

- [ ] Loading, empty, offline, error, and retry behavior is defined for the screen's data.
- [ ] Stale requests cannot update a different route, user, or abandoned screen.
- [ ] Safe areas, keyboard avoidance, orientation, and system bars work on supported devices.
- [ ] Long collections use appropriate virtualization and stable keys.
- [ ] Screen title, reading order, touch targets, and focus are accessible.
- [ ] Dynamic text, themes, localization, and right-to-left layouts remain usable where supported.

## 3. Verification

---

- [ ] Tests cover route inputs, visible state changes, user actions, and navigation outcomes.
- [ ] Device checks cover supported platforms, keyboard behavior, and assistive technology.
- [ ] Deep links, back gestures, and focus lifecycle are checked in the app.
