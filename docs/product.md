# Product

The Vocabulary App is a server-backed vocabulary trainer for browsers and Telegram Mini Apps. This repository contains the responsive client, API, Telegram integration, and production assets; it does not contain a native Swift application.

## Current product

- Telegram identity shared by the website and Telegram Mini App.
- Distinct learning and known languages stored with the profile. They control card labels and the browser speech voice; changing devices does not create separate settings.
- The bot's `/start` and `/help` commands return a compact launch menu for Learn, Add Word, and Words. Each button opens the Mini App directly on that section.
- Responsive Learn, Add Word, Words, and Progress sections. They form the four primary destinations on mobile and desktop. Settings is a secondary destination opened from a gear button and returns to the section that opened it. Mobile Telegram leaves room for its overlay controls without redundant page titles. Add Word keeps its primary action above the bottom navigation and scrolls the card only when its content exceeds the available space.
- On a touch phone, focusing an Add Word field hides the bottom navigation. The card is
  centered when idle, stays clear of Telegram's controls, and scrolls the selected field
  into view when space shrinks. Add Word stays close above the software keyboard. A narrow
  desktop window keeps its navigation while typing.
- Centered review cards. Before reveal they show only the question. A known-language
  question presents multiple meanings as an unnumbered vertical group instead of joining
  them with punctuation. After reveal, cards use one stable reading order: learning
  language, ordered known-language meanings, then the optional comment. Multiple meanings
  are individually numbered there; a single meaning is not.
- One word is one card with one learning-language value and one to eight ordered known-language meanings.
- Add Word offers a translation button beside the optional empty meaning field. It appends up to
  the selected maximum of one to eight distinct suggestions for the learning-language
  text and preserves entered meanings. When the learning-language field is empty and
  at least one meaning is filled, its sparkles button translates the first filled
  meaning and inserts one editable result. Both directions use the language pair and
  provider selected in Settings. The user may edit, remove, and reorder suggestions.
  Only Add Word saves the card. Providers may return fewer suggestions than requested. Settings
  keeps the selected method and maximum across devices. Settings refreshes the saved
  values when opened or when its tab becomes active again. The unsaved Add Word
  draft stays in memory while moving between app sections. Missing or failed translations
  show a toast with a Settings shortcut and do not alter the draft or save a card.
- Add Word and Edit share a meaning editor without a plus button. Typing offers one more empty field until eight meanings are filled. Any populated meaning can be deleted or reordered by dragging its handle. While dragging, neighboring meanings shift to show the exact resulting order before release; moving beyond the populated rows keeps the first or last position selected, and releasing settles into that order without an intermediate return to the old layout. The empty field is optional, does not participate in reordering, and is never saved.
- Focused word editing with separate Save and Cancel actions; review level remains read-only
  and is hidden while editing. Edit and Delete remain separate actions on the word screen.
- Optional comment for examples, nuance, and notes.
- Scheduled Review followed by infinite Free Review.
- The active review-mode badge opens a short contextual explanation. The whole Level card opens an explanation of level progress; neither control relies on a tiny question-mark target.
- A learning-language question is centered against the full review card, with pronunciation attached directly below it. Oversized questions and their pronunciation control scroll together.
- Swipe or drag a revealed review card left for a wrong answer and right for a correct answer; the card fills softly with the corresponding color as the gesture progresses, while a quiet contentless card stack appears underneath. Once the gesture is accepted, the next question stays hidden until the outgoing card is fully off-screen, then fades and focuses into place. Desktop keyboard arrows use the same transition. Learn does not scroll as a page; only oversized card content scrolls vertically. Mobile Telegram's vertical close gesture is disabled while Learn is open so it cannot interrupt card swipes.
- Words can be searched and sorted by date added, alphabetically, or by learning level from a compact custom menu. Date defaults to newest first, text to A–Z, and level to 0–9; choosing the active criterion again reverses it. Swiping a row left progressively reveals a rounded Delete action without opening the word. A medium swipe leaves it available to tap and attached to its row during list scrolling; a deep swipe expands the action and opens confirmation directly. Mobile Telegram's vertical close gesture is disabled while Words is open. Deletion always requires confirmation.
- Adding an already saved word is a neutral result with a direct link to the existing card; View after a successful add opens the new card directly.
- Browser speech synthesis for the learning-language side.
- Best-effort fullscreen presentation inside supported mobile Telegram clients.
- A light, dark, or device-matched appearance stored in the user's profile.
- A personal Progress screen with the exact current streak, current vocabulary size, and
  one interactive 12-week calendar for Answers and Words added. Selecting a calendar day reveals its exact answer
  or addition count. The calendar owns touch drags in both axes, and mobile Telegram's
  vertical close gesture is disabled while the interactive calendar is present. A
  brand-new account sees one Add Word action instead of empty analytics.
- Opt-in Telegram reminders when Scheduled Review cards are ready.
- A Contact Support headset icon appears only in Settings: in the mobile heading or
  the desktop titlebar. It opens private messages to `@thevocabularyapp`, without
  a support form, an extra settings row, or changes to the bot.
- Server-side persistence and user isolation.
- An owner-only website analytics page at `/analytics` for registration growth,
  learning-active DAU/WAU/MAU, daily answer and word counts, and sortable user totals.

Offline mutation replay, tags, and decks are deferred until the core online experience is proven.

## Progress rules

An active day is a local calendar day with at least one accepted review answer. Correct
and wrong answers count in both Scheduled Review and Free Review. Showing a card or adding
a word does not count toward the streak.

The current streak is the consecutive run of active days ending today or yesterday. This
keeps an existing streak intact during the current day until the user has had a chance to
study; it resets after a full local calendar day is missed. Duplicate answer submissions
remain idempotent and cannot inflate activity.

Words added are grouped by their original creation time. Deleting a word later removes it
from the current collection but does not rewrite the historical addition count. An active
addition day contains at least one created word and is independent of the review streak.
The vocabulary size counts current, non-deleted word cards, including those not yet
reviewed.

The client sends its current IANA time-zone identifier when it requests progress. The
server keeps canonical timestamps in UTC and groups them into calendar days in that time
zone. The time zone is resolved per request rather than stored as another user setting, so
travel follows the device currently in use.

## Review rules

Levels are integers from 0 through 9. New words start at level 0.

Scheduled Review serves new and due words. New words are available immediately. A correct answer raises the level by one. A wrong answer on a new word leaves it at level 0; on an established word it returns the card to level 1. Either wrong answer schedules the next review in 16 hours. After a correct answer, the interval for the resulting level is:

| Level | Interval |
| --- | ---: |
| 1 | 16 hours |
| 2 | 4 days |
| 3 | 7 days |
| 4 | 14 days |
| 5 | 21 days |
| 6 | 30 days |
| 7 | 45 days |
| 8 | 60 days |
| 9 | 90 days |

Further correct answers at level 9 extend its interval to 135 and then 180 days. The 180-day interval is the maximum. Free Review answers do not change this interval.

Free Review starts only when Scheduled Review is empty. It draws from all active words and never changes `level` or `nextReviewAt`. The next word is selected from its current level, time since last shown, and seven most recent answers in either review mode. Recent mistakes carry more weight, while a long absence has a capped influence. The last nine shown words are held back when enough words exist.

Moving to another tab and back keeps the current review card, its direction and reveal state, the scheduled queue, and the recent Free Review cooldown. A full application reload deliberately starts a fresh session from server data.

An accepted answer immediately selects the next card locally, but its content is not rendered beneath the outgoing card. When that card is fully off-screen, the exact next question fades and focuses into place without waiting for the server response. It can then be revealed while the previous answer is being saved, but another answer waits for server confirmation. A failed save keeps the same card and offers an exact retry rather than selecting again.

The first side is chosen randomly. Every subsequent presentation of the same word alternates direction.

## Telegram reminders

Telegram reminders are disabled by default. The setting can be enabled only from the
Telegram Mini App after Telegram grants the bot write access, and it can be disabled from
any authenticated client.

Each completed review answer starts a new reminder cycle, regardless of answer correctness
or review mode. The server checks the cycle after 1, 2, 4, 7, 14, and 30 elapsed days. At
each milestone it sends one reminder only when at least one active card is ready for
Scheduled Review. A milestone with no due cards is consumed without sending. No more
reminders are sent after day 30 until another answer starts a new cycle.

The message uses the current due-card count and the neutral Russian copy “К повторению
готовы N карточек.” with correct singular and plural forms. Its “Повторить” button opens
Learn, where Scheduled Review remains ahead of Free Review.

## Data ownership

Each Telegram identity maps to one internal account in The Vocabulary App. A new user receives an empty account. All words, language and appearance settings, and sessions are scoped to that internal account. There is no separate device-sync control: authenticated devices read and write the same server profile.

The administrative analytics page is the only cross-user read surface. It is absent from
normal navigation and the server authorizes it against the configured owner Telegram ID.
It exposes profile labels and aggregate counts, never word text or meanings.
