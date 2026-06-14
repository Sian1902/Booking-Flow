# Hearth Bookings — Question 2

## What Was Fixed

Two visible issues were present in the booking flow:

1. **Empty grid with no explanation** — when a date had no availability, the time-slot picker rendered an empty grid with no message. Users had no idea whether the venue was closed, fully booked, or if they'd picked the wrong time. The backend already returned a `reason` field that was being ignored entirely.
2. **No venue memory across sessions** — users had to re-select their venue on every visit, adding unnecessary friction.

---

## Empty State Design

Each `reason` from the backend maps to a distinct state with its own icon, message, and actionable suggestion:

| Reason | Title | What the user sees |
|---|---|---|
| `fully_booked` | No slots available | Told the room is fully booked, prompted to try a different date |
| `venue_closed` | Venue is closed | Told the venue isn't open that day, not just that time |
| `outside_hours` | Outside opening hours | Told the valid window (09:00–17:00) so they can adjust immediately |

Each state is visually distinct — different icon, different accent color — so users can tell them apart at a glance without reading the full message.

---

## Storage Choice

`localStorage` persists across tabs and browser restarts, which is exactly what "across sessions" means. The value stored is a plain venue ID string — no PII, no sensitive data — so there are no privacy concerns with this approach.

---

## Loading State

The 2-second delay is simulated inside `fetchAvailability.js` using a `Promise` with `setTimeout`. No spinner library is used — the loader is three dots with a staggered CSS bounce animation, written as a self-contained component with an injected `@keyframes` style tag.

---

## Trade-off: Accessibility vs Visual Polish

I prioritised accessibility over visual polish. A booking platform handles real transactions — a user who can't tab to a time slot, or who can't hear an error state announced by a screen reader, loses money, not just time. Every empty state uses `role="alert"` and `aria-live="polite"` so screen readers announce the state change automatically without the user having to navigate to it. Time slot buttons use `aria-pressed` to communicate selection state and `aria-label` to spell out the full action. Visual polish can be layered on top of semantic HTML and ARIA attributes; retrofitting accessibility onto a visually complete component is significantly harder. For a booking product where repeat customers and venue operators skew older, accessible-first is the correct default.

---

## Pushback

If product asked to add **date-range searching** next — letting users pick a full week and see all availability across it — I'd push back until the single-date flow is stable in production. Expanding the input surface before the feedback loop is trusted means we'd be building on top of a flow users still find confusing, and the empty states for a range query are significantly more complex to design and communicate clearly.

---

## Component Structure

```
src/
├── components/
│   ├── BookingFlow.jsx      # main component, owns all state
│   ├── TimeSlotPicker.jsx   # renders slot grid or delegates to EmptyState
│   ├── EmptyState.jsx       # handles the three reason states
│   └── Loader.jsx           # hand-rolled bounce animation
├── mocks/
│   └── fetchAvailability.js # simulated fetch with 2s delay
├── App.jsx
└── main.jsx
```

---

## What I'd Add With More Time

- **Date picker** — the current flow hardcodes venue selection but has no date input; a real flow needs both
- **Optimistic UI** — confirming a slot could update the UI immediately and roll back on failure rather than waiting for a server response
- **Toast notifications** — confirmation of a booked slot currently renders inline; a toast would be less disruptive to the flow
- **Test coverage** — each empty state, the localStorage behaviour, and the loading state all warrant unit tests with React Testing Library
