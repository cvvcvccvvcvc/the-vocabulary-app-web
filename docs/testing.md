# Testing

Validation is proportional to the affected layer:

- Domain changes require deterministic unit tests with injected clocks and seeded randomness.
- Persistence and API changes require isolated temporary SQLite tests.
- Authentication helpers require signature, expiry, malformed-input, and browser-bound
  OIDC state tests.
- UI changes require a production build and focused manual checks at phone and desktop widths.
- Words checks cover every sort criterion in its default and reversed directions, including
  equal-value tie breakers and the compact mobile menu. On an actual mobile Telegram client,
  verify diagonal row drags and list scrolling with Delete revealed: scrolling stays native,
  the action remains attached to its row, and the Mini App does not hide.
- Meaning-editor tests cover automatic empty slots, replacement without changing field
  identity, first/middle/last deletion, reordering, the eight-meaning limit, composition,
  reset, and serialization. Manual checks exercise both Add and Edit at 320/390 pixels
  and desktop width, light/dark themes, mouse and touch-handle reordering, cancelled drags,
  live neighbor displacement, edge scrolling at different refresh rates, Save/reopen and
  Cancel, and clearing/retyping a focused field. The visible order before release must match
  the immediate order after release and the saved order after reopening, without a frame of
  the previous layout between those states.
  Check the software keyboard, text selection, composition, and Telegram's vertical
  close gesture on an actual phone; desktop emulation does not prove those behaviors.
  On mobile Add in Telegram, check the idle card is centered below Telegram's controls.
  Tap the first meaning and Comment: each field should be visible on focus, before typing,
  with no second jump. The card should scroll only inside itself, and Add Word should sit
  close above the keyboard. The bottom navigation should disappear during touch input and
  return after the keyboard closes; at a narrow desktop width, it stays visible.
- Translation checks cover per-user method persistence, authentication, Google and Yandex
  response parsing, deduplication, direction and length validation, the selected
  one-to-eight-result cap, and suggestions without creating a card. At phone and desktop
  widths, check that the sparkles button follows the empty meaning and appends suggestions. Check
  that typing a meaning first reveals sparkles beside the empty word, fills it from the
  first meaning, and leaves entered meanings intact. During pending requests change
  the source, reorder the first meaning during reverse translation, or type the word
  manually. Late responses should leave the edited draft as entered.
  Check that both buttons use the same icon and 44-pixel target and leave the fields
  centered across phone widths. Verify a missing or failed translation shows a toast
  that opens Settings without changing the draft.
  With two tabs, change the maximum in one and return to Settings in the other; it must
  show the server's current value before another edit. Changing the theme from a stale
  tab must preserve the latest translation method and maximum.
- Deployment changes require configuration validation before they reach the server.
- Reminder changes require milestone-boundary, opt-in, deduplication, delivery-result, and
  Worker transport tests.
- Documentation changes require checking local links and named paths. When a document changes
  a behavior or operational claim, verify it against the owning code, test, or tracked
  configuration rather than another summary document.

Before a release, run:

```bash
pnpm test
pnpm typecheck
pnpm build
```

The minimum scheduling suite covers level clamping, every interval, the 16-hour boundary, wrong-answer relearning, level-9 interval growth and cap, Scheduled versus Free mutation rules, direction alternation, Free Review cooldown and fresh weighting, and review-session continuity across navigation and vocabulary changes. Migration tests cover old due dates with later Free Review activity and missing Scheduled history.

The progress suite additionally covers streak continuation through today or yesterday,
reset after a fully missed day, duplicate activity days, both review modes and answer
outcomes, authenticated user isolation, invalid time zones, the 84-day activity window,
soft-deleted vocabulary, and calendar grouping across a daylight-saving transition.
Manual UI checks cover light and dark themes, 320- and 390-pixel phone widths, desktop
width, both activity modes, tap and drag day selection, page scrolling outside the
calendar without Telegram minimizing during calendar drags, the pre-study call to action,
and Settings returning to Progress while Progress remains the selected primary
destination.

The reminder suite additionally proves that empty milestones are consumed, one completed
answer starts a new cycle, claims are at-most-once, Telegram rejection disables opt-in, and
the existing webhook relay remains unchanged.
