# Verbo UI guide

Source of truth for every mockup and UI change. Read it first. Update it in the same change when the UI changes.

Built from the prototype source `lazy23.dc.html` (December 18, 2026). Screens are in `screens/`. Mockup tokens are in `mockup-tokens.css`. Mockups must link that file, so colors and components match the app.

Status marks: **IN APP** means it exists today. **PROPOSED** means waiting for Zee's approval. Do not build PROPOSED items before approval.

## 1. Working rules

1. Thoughts and suggestions first on design questions. Build after approval.
2. Show a mockup or screenshot before building new UI. Use `mockup-tokens.css`, never invent colors.
3. Build one step at a time.
4. Never mention "Claude" inside the app. Label AI content "Made with AI". Meaning and interpretation content is AI generated and appears only after the user taps the generate-with-AI button.
5. Words of Jesus are red by default.
6. The app is offline first. Anything the UI needs must work with no network.
7. Say "created or updated the artifact", never "published".
8. Always include the prototype link when sharing: https://claude.ai/artifact/3LDu9GYFEFnaiu4XUbw1dX#play-827097a0b5e0
9. "Live" means the `v3` branch (https://iampjgb.github.io/verbo/v3/). Never touch `main` or `v2`. Push only when Zee says so.
10. Writing style for text Zee reads: short declarative sentences, plain words, no em-dashes.

## 2. Color tokens (IN APP)

Defined in `THEMES` in the prototype. Three themes: Paper (default), White, Dark. Always use `var(--token)`, never a hex.

| Token | Paper | White | Dark | Use |
|---|---|---|---|---|
| bg | #FFFBF7 | #FFFFFF | #121212 | Page background |
| surface | #FFFFFF | #FFFFFF | #1E1E1E | Cards, sheets, chips |
| ink | #222222 | #222222 | #F2F2F2 | Main text |
| ink2 | #3D3A37 | #3D3D3D | #DADADA | Secondary text, chip text |
| muted | #6A625B | #6A6A6A | #B0B0B0 | Labels, hints |
| line | #EFE8E1 | #EBEBEB | #3A3A3A | Decorative dividers only |
| control | #8A8179 | #818181 | #767676 | Visible outlined controls and field boundaries |
| danger-tint | #FDECE9 | #FDECE9 | #342120 | Error panels |
| on-danger | #FFFFFF | #FFFFFF | #121212 | Text on filled destructive controls |
| chip | #F7F1EB | #F7F7F7 | #262626 | Chip and segmented control fill |
| primary | #C93458 | #C2304F | #FF7A90 | Buttons, active states, progress |
| on-primary | #FFFFFF | #FFFFFF | #121212 | Text on primary |
| accent | #C93458 | #D23C5E | #FF7A90 | Focus ring (3px outline), selection ring |
| tint | #FCEEF1 | #FFF0F3 | #3A1D24 | Soft primary fill, playing verse |
| ok / ok-tint | #1E7A46 / #EAF6EF | same | #7DD3A0 / #15291D | Success, offline, done |
| warn | #B54708 | same | #F5A35C | Behind schedule |
| red | #C93458 | #C2304F | #FF7A90 | Words of Jesus |
| link | #1D4E89 | same | #8DB7F5 | Cross-reference chips, "Read more" |
| bar / on-bar | #222222 / #FFFFFF | same | #2C2C2C / #F2F2F2 | Dark bottom action bars |
| hero, hero-btn | #C93458 | #C2304F | #4A1F2B | Home "Continue reading" card |

Highlight colors (`HL`): gold #FDF0B8, green #D9F0DC, blue #DCE8F8, pink #F9DDE6, purple #E8DFF5. Dark: #4A3F12, #1D3A24, #1D2E47, #45202D, #33264A.

### Contrast and primary-action rules

- Normal text and meaningful labels: at least 4.5:1 against the actual background. Large text and meaningful UI boundaries: at least 3:1. Do not rely on color alone.
- Use `--control` for outlined pills/chips, input boundaries and switch outlines; `--line` remains a decorative separator. Dark `--control` against `--surface` and `--chip` is 3.67:1 and 3.33:1 respectively.
- All primary fills pair with `--on-primary`, not fixed white. Dark rose with dark ink is 7.53:1. Filled danger uses `--on-danger`. Error copy uses `--danger` on `--danger-tint` (6.64:1 in Dark). Saved status uses `--ok`, with a text label; avoid claiming save before transaction success.
- Dark reading text is `--ink`; muted copy is `--muted`. Scripture references, people and places and original words keep their meaning colors and underline styles. In highlights, inherit the reading color.
- Prefer one dominant primary action per screen. Secondary actions are text or outline actions. Preserve 44px touch areas and visible focus. Validate Paper, White and Dark, and actual rendered component states before release.

## 3. Link and meaning colors (IN APP, prototype lazy25, December 18, 2026)

Each kind of tappable item has one color and one underline style, in every screen. Tokens: `--ref`, `--ent`, `--word`, `--danger`.

| Item | Token | Paper | Dark | Underline | Opens |
|---|---|---|---|---|---|
| Scripture reference | `--ref` | #1D4E89 | #8DB7F5 | dotted | Verse drawer |
| Person, place, event | `--ent` | #1F6B5A | #6FCBB5 | dashed | Person or place drawer |
| Greek, Hebrew, Aramaic word | `--word` | #55257A (deep plum) | #D6B8FF | double | Word drawer |
| Link inside a book (contents, footnotes) | `--primary` | #C93458 | #FF7A90 | solid | Jumps in the book |
| Words of Jesus | `--red` | #C93458 | #FF7A90 | none | Not tappable |
| Destructive action | `--danger` | #B3261E | #FF8A80 | none | Confirms or removes |

Rules:
1. Underline style repeats the type, so color is never the only cue.
2. Rose red (`--primary`) is for buttons, chips, active states, progress and in-book jump links. It is not used for the three link types.
3. Inside a highlight, a link takes the reading text color and keeps its colored underline. This applies to all link types, so no link color competes with a highlight. Highlight colors are unchanged.
4. Drawer labels use the link color of the type: VERSE (ref), PERSON or PLACE (ent), GREEK or HEBREW (word). Chips inside a drawer follow the same colors: key verses ref, related people ent, word roots word.
5. Bible reader (not built yet): links in normal verses use the three colors. Inside red verses, links inherit the red and show only the underline.
6. Plum was chosen over gold, orange and olive. It is the only hue not already used. The deeper shade keeps it readable on the purple highlight.

Contrast (checked): ref 8.15 and 9.12, ent 6.16 and 9.71, word 10.6 and 10.8, on Paper and Dark. Word on the purple highlight: 8.4 on paper and 8.0 in dark. Ref and ent on all five highlights: 4.9 or higher.

## 4. Typography

| Role | Font | Size and weight |
|---|---|---|
| UI text | Inter | 14 regular for body rows, 15 for pills, 16 for list rows |
| Labels | Inter | 14, 600, proper case (never uppercase), `muted` |
| Page and sheet titles | Literata | 600, 19 to 22. Hero title 30 |
| Reading text (Bible) | Literata (also Lora, Atkinson Hyperlegible, set by the user) | User sized |
| Reading text (books) | `readFont` from Aa settings, Literata default | User sized, line height about 1.6 |
| Verse numbers | Inter | .6em, 600, `muted`, raised |
| Small text | Inter | 13 for captions and hints, 12 for nav labels |

Weights in use: 600 (most), 700, 500. Do not add others.
Sizes seen in the code: 12, 12.5, 13, 13.5, 14, 14.5, 15, 16, 17, 18, 19, 20, 22, 26, 30. Use whole sizes only (12, 13, 14, 15, 16, 17, 19, 22, 30). The half sizes are drift to clean up.

## 5. Spacing, shape, depth

- Page padding: 20px sides. Content gap between cards: 16px. Row padding: 10px 20px. Chip gap: 8px.
- Gap scale in use: 2, 4, 6, 8, 10, 12, 14, 16, 24. Prefer 4, 8, 12, 16, 24.
- Radii: sheets 24 top, cards 16, buttons and chips 999 (full pill), small tiles 12, inputs 12, highlights 3. Radii seen in code: 20 (33 uses), 12, 14, 10, 18, 22, 16, 13, 6, 5, 3, 2. Use 12, 16, 20, 24 and 999 for new work.
- Shadows: `sh1` cards, `sh2` left drawer, `sh3` bottom sheet, `shp` primary button glow. Dark mode swaps shadows for a 1px light ring.
- Dim layer behind sheets: `rgba(0,0,0,.42)` (`.scrim`).

## 6. Touch targets and accessibility

- Minimum tap size is 44 x 44. Seen in code: 48 (19 uses), 44 (15), 52 (7), 56 (4), and below the minimum: 40 (9), 36 (5), 38 (2). Fix the under-44 ones when touched.
- Focus: 3px `accent` outline, 2px offset, on keyboard focus.
- Motion: sheets slide up 48px in .22s, drawers slide in from the left, pages fade .15s. All stop under `prefers-reduced-motion`.
- Every icon button has an `aria-label`. Sheets use `role="dialog"` with an `aria-label`.
- Screen reader fallbacks stay in the DOM when a control is visually hidden (for example the page bar in books).

## 7. Components (IN APP)

| Component | Class | Notes |
|---|---|---|
| Icon button | `.ib` | 44 x 44, round |
| Pill button | `.pill`, `.pill.pri` | Secondary and primary. 44 high, 15px, 600 |
| Chip and filter | `.chip`, `.chip.on` | 44 high, active fills with primary |
| Segmented control | `.seg` | Two or three options, active has `sh1` |
| Tabs | `.tabbar`, `.tab` | 44 high, active has a 2px primary underline |
| Bottom sheet (the drawer) | `.sheet` + `.grab` + `.scrim` | Max 88% high, 24px top radius. Used by Study, Contents, Aa, Highlight, Add to library, item details |
| Link drawer | `.sheet` (overlay `lk`) | Opens at 64% height, handle toggles 88%. Verse, person or place, word. Back arrow when stacked. Full page only from its button |
| Left menu drawer | `.drawer` | 300px wide, from the hamburger |
| Page | `.page` + `.hd` | Full screen, 52px header, back button at left |
| Card | `.card` | 16 radius, `sh1` |
| List row | `.row` | 52 high, chevron at right |
| Switch | `.sw` | 46 x 26 |
| Field | `.field` | 1px line border |
| Bottom nav | `.navb` | Home, Read, Library, Search, Devotion (24px outline heart). Active uses primary; inactive uses muted. |
| Toast | `this.toast` | Short, bottom |
| Progress | `.uprog` | 3px, primary fill |

Navigation patterns:
- Leaving a screen to a detail uses `this.push(page)`, Back returns with `this.back()`.
- Anything opened from a book keeps the book's place and offers a way back.
- Z-index layers in use: page 40, sheet and scrim 55 to 60, reader bars 70 to 90. Fifteen values exist. Keep new layers inside these bands.


### Reading style and text size (prototype lazy27, December 18, 2026)
- Reading style: two cards (Pages, Scroll), 92px tall, icon above label, selected = 2px `--primary` border on `--tint`. One hint line below.
- Gestures work in both styles: sideways swipe and edge taps (outer 30% in Pages, outer 20% in Scroll) turn a screen. Vertical swipe also turns in Pages. The center tap shows the bar.
- Text size: sample line in the reading font, then a slider with small A and big A at the ends, the number beside the label, and a Reset link. 22px above the Theme label.


### Links in the Bible reader and the Study drawer (prototype lazy29, December 18, 2026)
- People and places in Bible verses use the `--ent` color with a dashed underline, drawn with the CSS Highlight API (no extra elements in the verse button). A tap on the name opens the link drawer.
- Verses in red-letter or with a highlight background keep their reading color and show only the dashed underline.
- Study drawer: Greek words and Strong's chips use `--word`; cross-reference labels use `--ref`.
- Original-language words: the offline lexicon (STEPBible TBESG and TBESH, CC BY 4.0) loads after start. It adds Greek lemmas and inflected forms, Hebrew and Aramaic. Aramaic words are labeled ARAMAIC in the drawer. The drawer shows the credit line for these entries.


### Shared pieces (step 1, prototype lazy31, December 18, 2026)
The template language has no components, so shared pieces are CSS classes defined once. Use these, not inline styles.
- Sheet handle: `.grab` (44 x 5, `--muted` at 40%). One look for every sheet.
- Sheet header: `.sh-head` (48px, 20px left padding), `.sh-head.bk` when a back arrow comes first, and `.sh-title` for the title (20px, Literata). 13 sheets use them.
- Page title: `.pg-title` (19px). Used by 11 page headers.
- Form section: `.fld` (label plus control, 10px gap, 20px side padding). Variants: `.fld.z` (no side padding, for chip rows that scroll edge to edge) and `.fld.th` (22px above, for Theme).
- Section label: `.lbl`, with `.ind` (20px side padding), `.s1` (10px above, 4px below) and `.s2` (12px above, 4px below).
- Row divider: `.bb`. Padded list row: `.rowp`. Wrapping chip row: `.wrap8`.
- Icons: one sprite at the top of the template holds 32 icons (`close`, `back`, `next`, `menu`, `down`, `plus`, `check` and others). Use `<svg class="ic" width="22" height="22" aria-hidden="true"><use href="#i-close"/></svg>`. `.ic` sets the 1.8px round stroke. Add new icons to the sprite, not inline. 143 of 159 icons now use it.
- Still inline: icons used only once, switch track and knob (set from state), card variants, calendar cells.

## 8. Screens captured (`screens/`)

01 Home, 02 Library, 03 Library item sheet, 04 Book contents, 05 Book reader, 06 Aa sheet, 07 Bible reader, 08 Study drawer, 10 Search, 11 Notes, 12 Menu drawer. The Study Library tab was not captured (the tab selector did not match in the test script).

## 9. Audit findings

1. **Rose red does too many jobs.** It is the theme color, the buttons, the chips, the active tabs, the section numbers in the Study drawer (3:1–15), the book section links, the verse links in books and the words of Jesus. Same value for all, so none of them reads as its own thing.
2. **`--link` blue exists but is barely used.** Five places. Book verse links ignore it and use `--primary`.
3. **People and place links have no text color.** They inherit the default anchor color (blue on iPhone), so "Christ" shows blue with a green underline.
4. **Three greens.** `--ok` #1E7A46, #2E7D4F (offline badge), #2E7D6B (people underline). Only the first is a token.
5. **Hardcoded colors outside tokens.** #D9B65C gold (17 uses, covers), #1F1D1A (5), #B3261E (Remove), #2E7D4F, #2E7D6B, plus many `#fff`. No `--danger` token.
6. **Two golds for highlights.** Search highlight `rgba(255,214,102,.55)` and the gold highlight color #FDF0B8.
7. **Radii.** 14 different values.
8. **Type sizes.** Half sizes (12.5, 13.5, 14.5).
9. **Tap targets.** 16 uses of min-height below 44 (40, 38, 36).
10. **Z-index.** 15 different values with no named layers.
11. **No inline links in the Bible reader.** Verses there show no person, place or word links. People and words live in the Study drawer. Books have inline links. A reader sees two different systems.

## 10. Planned changes (need approval)

1. DONE in the prototype: `--ref`, `--ent`, `--word`, `--danger` tokens, link drawer (verse, person, place, word) in books, original-language detection by script and transliteration. Still to do on the full Strong's data (the prototype has 165 Greek entries, no Hebrew).
2. Not yet pushed to v3.
3. Study sheet rows and Study drawer tabs adopt the same colors.
4. Clean up drift: radii, half font sizes, sub-44 targets, stray hex colors, z-index bands.
5. Decide whether the Bible reader gets the same inline links.

## 11. Checklist before any mockup or update

- Uses `mockup-tokens.css` or `var(--token)`, no new hex.
- Link colors and underlines match section 3.
- Tap targets are 44 or larger.
- Works in Paper and Dark.
- Radii, sizes and gaps come from section 5 and section 4.
- Back behavior is defined.
- Offline behavior is defined.
- "Made with AI" label on any AI content, no mention of Claude.
- Reduced motion handled.

## Reading progress footer (reader)
- The footer shows one item at a time. Tap it to cycle: Page, Percent, Pages left, Off. Saved in `verbo-urprog`.
- Page: "Page 188 of 1,030". Book-wide, estimated from text length, so it agrees with the percent.
- Percent: "18% of the book". Pages left: "170 pages left in this section".
- A 3px bar above the footer always shows book progress.
- Scroll mode shows percent only.
- Text and display has a "Reading progress" chip row with the same four choices.

## Reader header
- Line 1: book title, bold serif, truncated with "…". The Read tab (Bible) is a main tab, not a pushed reader, so it keeps its own top bar: chapter picker, version, tools.
- Line 2: muted, sentence case. Shows the section title if it differs from the book title. Otherwise "Section X of Y". Never "Cover", never a repeat of line 1, never all caps.
- Same layout everywhere: back left, title block centered, Text and display and Contents right.
- Code: `urSecLabel(w, sec, idx)`.

- Page turn: after a back turn the top line is checked and nudged so no half line shows under the header.

## Share verse sheet
- Pages inside one sheet: main (live canvas preview, Background row, Shape, Text, Verbo mark, Copy text, Save image, Share), Background picker (tabs Scenes, Colours, Your photo; 3-column tiles with ring and check), Your photo (drag, pinch or wheel to move and zoom, Darken slider 0 to 80, Text, Replace photo, Use this).
- Shape shows name and ratio only: Square 1:1, Portrait 4:5, Story 9:16. No pixel sizes.
- Picture is drawn on a canvas in the app, exported at 1080 px wide. PNG for scenes and colours, JPEG for a photo.
- Scenes are drawn from data (`SH_SC`), colours from `SH_CO`. Both work offline and need no licence credit.
- Save image and Share use the phone share sheet when it accepts files. Otherwise Save downloads the file, and Share sends the text only.
- Choices are saved in `verbo-share`. A chosen photo is not saved between sessions.
- Bible shares have a "Verses" stepper (− Verse, range label, + Verse) for up to 8 verses from the chosen verse, within the chapter. Reference becomes "Romans 8:28–30".
- Book quotes from the universal reader use the same sheet, titled "Share quote". The reference line is "Book title · Author", cut with "…" if too long. No version label.

## Scripture references in books (engine)
- The reference finder accepts book names up to 13 letters (Thessalonians), multi-word names (Song of Solomon, Song of Songs) and ranges with any dash (en dash, hyphen, U+2010 to U+2015, minus) with invisible characters around it (U+FEFF, U+200B, U+2060).
- The EPUB converter strips U+FEFF and U+2060, removes U+200B next to digits or dashes, and turns a dash between two digits into an en dash. Books already stored are cleaned once when they load (`uFixWork`, flag `clean: 2`).

## Page scrubber (book reader)

Where: top row of the center-tap bar. Hidden in the Bible Read tab (it has its own top bar).
- A real `input type=range`, created by script inside `#ur-scrw`. The framework resets any slider written in the template, so do not move it there.
- Scale is the whole book, one step per estimated page. `aria-valuetext` reads "Page 470 of 1,546, section name". Arrow keys work. Touch target is 44 px.
- Ticks mark section starts (60 at most). A hollow dot marks the page where the drag started.
- Do not change the thumb style when a drag starts (class, size, background). The browser loses the drag and jumps the value to 0. The "active" look is a drop-shadow on the slider instead.
- While dragging, a cover (page background, solid) fills the screen from under the header down to the bar. It shows three page cards. The middle card is a true miniature of the page at the user's text size. The side cards are dimmed and cut at the edges. Under the cards: "Page X of Y" and the section name. Chip at the top: "Started on page N".
- Pictures and tables show as a grey block with an icon and the word Picture or Table.
- Page numbers are estimated from text size and screen size (canvas width of a sample line). One definition is used by the footer, the slider and the preview. The Reading progress hint says so.
- A page starts at a paragraph start when the estimate lands near one. Otherwise it starts at a word.
- Release jumps to the exact text. Snaps to the start dot within 8 px. A cancel glides back. "Back to the text" becomes "Back to page N" and moves above the bar while the bar is open.
- Motion: cover fades in 140 ms, pages rise 12 px, slow drag slides cards 40 px in 120 ms, fast drag crossfades in 100 ms, release scales the middle card to 1.04 while the cover fades in 180 ms. Reduce motion turns all of it off.
- Known limits: a page can differ by one from the footer after a jump. Not tested on a real iPhone or with VoiceOver.


## Page scrubber placement (update, v3-proto-18)
- The slider now lives in the reader footer, above the page text. It replaces the thin top progress line.
- Touch band is 44 px tall on the line. Idle dot is 14 px. While dragging the dot gets a shadow and the cover preview opens.
- The footer keeps 34 px of clear space below the page text for the iPhone home swipe.
- The reader bar (centre tap) keeps Bookmark and Listen only. It is hidden while dragging.
- Tick marks show only while dragging.
- "Back to page N" sits above the footer. It sits above the bar while the bar is open.
- A drag that starts without a pointerdown or touchstart event still starts the scrubber on the first input event.
- Class name `scact` marks an active drag. Do not use `act`, which is the action-button class.
- App icon: rose #C93458, open book with V (option 83). Theme colours: light #FFFBF7, dark #121212.

## Back pills (v3-proto-19)
- Every "Back to…" pill is a split pill: label button, thin divider, × button. Class `bkp`.
- Each part is 44 px high. The × is 44 px wide and labelled "Dismiss".
- The label jumps back. The × only removes the pill and keeps your place.
- No timer. The pill stays until you use it or dismiss it.
- Pills: "Back to page N" and "Back to the text" in the book reader (`bkur`), and the cross-reference "Back to …" pill (`xbchip`).

## Page scrubber: hairline and tap to open (update, replaces the always-visible slider)
- While reading, the footer shows a 2 px progress hairline and the page text. Nothing else.
- Tapping the footer (the page text, 44 px high) opens the slider in a panel just above the footer. The footer does not change height, so page numbers stay the same.
- The panel closes when you tap the book text, turn a page, or tap the page text again. No timer.
- Opening the slider closes the centre-tap bar. A centre tap while the slider is open only closes the slider.
- The "what to show" setting (Page, Percent, Pages left, Off) lives only in the Text and display sheet.
- Back pill sits at 74 px above the footer, 120 px while the slider is open, 136 px while the bar is open.

## Opening screen (v3-proto-21, installed app only)
- Plain HTML and CSS inside index.html, written before support.js so it shows even when the script is slow. Works offline.
- Content: rose app icon (96 px), "Verbo" (22 px, 600), a 120 px sliding progress line. Background matches the saved theme: Paper #FFFBF7, White #FFFFFF, Dark #121212.
- Stays at least 650 ms from the start of the load so it never flashes. Then it crossfades over 400 ms: the icon grows 8 percent, the name drops 4 px, and the app fades in underneath over 450 ms. Reduce motion: no slide, no fade, no growth.
- After 8 s: "Still loading…". On a script error before start: "Something went wrong while opening Verbo." and a 44 px Reload button.
- The theme is now saved on this phone (`verbo-theme`) and read before first paint.
- iPhone launch images (`icons/splash-WxH.png`, 12 sizes, Paper only) show the same icon and name in the same position, so the hand-off from iOS to the app does not jump.
- The artifact (design canvas) has no opening screen.


## Haptics (v3-proto-22)
- A setting in the Text and display sheet: Haptics On or Off. On by default. Saved as `verbo-hap`.
- Always off when Reduce Motion is on.
- Android uses the vibration call. iPhone uses a hidden switch checkbox (iOS 17.4 or later). It only fires inside a tap, so a drag may not tick on iPhone.
- Kinds: soft (8 ms) when the slider opens or closes, tick (10 ms) for a section change and for Back, snap (14 ms) at the start-page snap, jump (18, 40, 18 ms) on release.

## Updates (v3-proto-23)
- Drag down to update is removed everywhere. Dragging down at the top of a page does nothing special.
- Verbo still checks by itself when it opens, when you return to it, and once an hour. A ready update shows the Update bar.
- Settings, Updates card: "Verbo checks for updates by itself. You can also check now." with a "Check for updates" button.
- No sound effects. Haptics only.

## Contents sheet (book)

- Header: "Contents", author, a thin progress bar, "Page N of T" and "% through the book".
- Two tabs in a segmented control: Contents and My marks. My marks has filter chips: All, Bookmarks, Notes, Highlights.
- Chapters are plain link rows. No borders, no boxes, no tinted background.
- The current chapter is bold ink with a small rose dot at the left edge. Earlier chapters are slightly dimmed.
- Each row shows the page number on the right. A chapter with marks shows a small "N marks" badge.
- Parts with chapters are semibold headers with a chevron to fold them.
- Front matter (title page, imprint, notes) folds into one "Front matter" row when you are past it.
- The sheet opens scrolled to the current chapter.
- Search stays above the list. There is no "Go to page" row.

## Text and display sheet (book reader)

- Order: Text size (with preview, slider and a Reset link beside the size), Theme, Font, Line spacing, Reading style, Reading progress, Haptics.
- Reading style is a two-part switch, Pages or Scroll. No tiles and no helper text.
- Reading progress is a one-line row showing the current value. Tapping it opens a small menu: Page, Percent, Pages left, Off.
- Haptics is a one-line switch. "Off while Reduce Motion is on" shows only when Reduce Motion is on.
- Verse numbers, Words of Jesus in red and Greek display are hidden in the book reader. They stay in the Bible reader.
- The sheet fits a 390 by 844 phone without scrolling.

## Gesture lock

- Pages: swipe sideways or tap the edges to turn. Dragging up and down does nothing.
- Scroll: drag up and down only. Swiping sideways and tapping the edges do nothing. A tap in the middle still shows or hides the bar.
- The page slider, Back pill, Contents and search jumps work in both styles.

## Switch helper

- Switching reading style in the Text and display sheet plays a short demo after the sheet closes (250 ms delay, about 1.9 s, 0.4 s fade).
- Pages: a finger slides sideways. Caption: "Swipe sideways or tap the edges to turn pages".
- Scroll: the finger drags up and down. Caption: "Drag up and down to scroll".
- The caption is a dark pill above the Back pill. It never blocks touches. The first touch dismisses it.
- It plays only when the style changes, not when a book opens.
- Reduce Motion: the finger is hidden and only the caption shows. The caption is a status message for VoiceOver.
- One soft haptic on the switch.

## Reader top bar

- Order: Back, title, Aa (Text and display), Contents. Contents stays at the far right, the easiest place to reach.
- A small rose dot sits at the top right of the Contents icon when the book has any bookmark, highlight or note. It has a 2 px ring in the page colour. It is hidden when there are none.
- VoiceOver label: "Contents" or "Contents, N marks".
- The Contents button has 4 px of extra room on the right edge.

## Tap a paragraph (book reader)
- A tap on the middle of a paragraph selects the whole paragraph and opens the tools bar. Tap the same paragraph again to close. Tap another paragraph to move the selection. A page turn closes the bar.
- In Pages, the left and right edges (30% each side) turn the page. In Scroll, edge taps do nothing.
- The bar is the same component as the Bible verse bar: header (quote start, Bookmark, Close), five colour dots, then icon-and-label actions Note, Copy, Share, Listen. There is no Study in the book reader (books have no word study). Tapping the in-text links covers references, people and places. Same colours as the theme bar variable. The old bottom bar is gone.
- Tapping a highlight selects it and opens the same bar. The current colour has a ring, a colour tap changes it, Note becomes Open note when a note is linked, and Remove shows as the last action. The white Highlight sheet is no longer used.
- Selection colour is a soft rose tint (24% of the primary colour). No borders around footnote numbers. No left bar on blockquotes or in the highlight sheet.
- The highlight sheet keeps line breaks in poetry.
- Mockup: mockup-AD-tap-paragraph.png

## Verse tools bar (Bible reader)
- A tap on a verse opens the tools bar (it no longer opens the Study sheet). Tap the same verse again to close.
- Tap a second verse to make a range, shown as "John 3:16–17". Highlight, Bookmark, Share and Copy act on every verse in the range. Tapping again while a range is selected goes back to one verse.
- Bar: reference, Bookmark, Close, five colours, then Study, Note, Listen, Memorize, Copy, Share, More.
- More opens a second row: Extend (adds the next verse), Cross refs (opens Study on the references tab), Compare (opens the two-version layout), and Remove (only when a selected verse is highlighted).
- Mockup: mockup-AE-verse-tools.png

## Note editor (notes step 1, branch notes-step1, December 18, 2026)
- One note page for Bible notes and book notes. Header: Back, "Note" title with a status line (Saving… / Saved with an `--ok` tick), Undo, ⋯, Done (`.pill.pri`). No trash icon in the header.
- Source card (`.ned-src`): `--chip` fill, 16 radius. Book or verse name, section in `--muted`, "Open ›" in `--primary`, then the quote in Literata, three lines at most. The whole card is the button.
- Template chip (`.ned-tpl`): outline pill with the template name. Opens the Templates sheet (`.sheet`, groups Start with, Study methods, Prayer and sermons).
- Title field: borderless, Literata 600 22px, placeholder "Title (optional)".
- Body (`.ned`): Inter 16, line height 1.6. Heading styles: Title = Literata 600 22, Heading = Inter 600 17, Subheading = Inter 600 15 `--ink2`, Small = 13. Quote = Literata with a 3px `--line` left border. Checklist box 18px, 6 radius, done = `--primary` fill and struck text in `--muted`.
- Highlights in notes use the reader `HL` colours as `<mark class="h-gold">` and so on. They swap to the dark set in Dark.
- Verse links in notes: `span.ref`, `--ref`, dotted underline. They link when the reference is followed by a space or punctuation, and unlink when edited into something that is not a reference ("John" alone is plain text). Inside a highlight they keep the text colour and only the underline is `--ref`.
- Template hints: `data-hint` on an empty paragraph, shown in `--muted` italic. Never saved as text. The hint is dropped once the paragraph has text.
- Template blocks (`section.ntpl`): each template sits in one block, 1px `--line` border, 12 radius, `--surface` fill (none in Dark). Header row: template name as a `.lbl` label and a 44px × button that removes the block (toast with Undo). Switching template replaces untouched blocks. With writing, the writing moves into the matching parts of the new template, and unmatched parts go at the end of the same block under their headings. Never appended loose into the note.
- Tool bar (`.ned-bar`): Aa, Checklist, Link a verse (`--ref`), space, Redo, Hide keyboard. Active buttons use `--tint` and `--primary`. It rides above the keyboard (`--ned-kb` from visualViewport).
- Aa panel (`.ned-pan`): replaces the keyboard. Rows: styles; B I U S + Quote, Divider; Bullet, Numbered, Checklist + Outdent, Indent; Left, Center, Right + highlight dots (none and five colours). Grouped buttons 44 high, 12 radius.
- ⋯ menu (`.ned-menu`): Template, Share, Copy text, Export as Markdown, divider, Delete note in `--danger`. Delete has no confirm. Toast with an Undo action (`.toast-act`) for 6 seconds.

## Notes step 2 (branch notes-step1, December 18, 2026)
- Names in notes: `span.ent` uses `--ent` with a dashed underline. An unclear name is `span.amb`: text colour stays, grey dotted underline in `--muted`. Never a link colour until confirmed.
- "Which John?" sheet: `.sheet`, label PERSON (or PLACE) in `--ent`, title "Which John?". Radio rows 60px: name in `--ent`, one-line description, "Likely" on the right when one candidate clearly leads. Last row "Not a person here" in `--ink`. Buttons: Leave unlinked (or Unlink) and Link (or Open).
- Recently deleted: a row at the end of the Notes list with the trash icon and a count. Page lists cards with "N days left", Delete forever (`--danger` text) and Restore (`.pill.pri`). Delete all in the header.
- Tool bar order: Aa, Checklist, +, Pen, Link a verse, space, Redo, Hide keyboard.
- Add to note sheet: 3-column tiles (`--chip`, 16 radius, icon in `--primary`): Photos, Camera, Video, Voice note, File. A storage line below.
- Media blocks: `figure.natt`, 12 radius, `--chip` fill, × in the top right (44px, translucent surface).
- Drawing page: full screen over the note. Header: close, "Drawing", undo, Done. Dotted grid canvas on `--surface`. Tray: Pen, Marker, Eraser; colours ink, primary, ref, ent, word, gold; width slider. Saved drawings are SVG with token colours, so they switch with the theme.
- Templates sheet (step 3): groups Start with, Study methods, Prayer and sermons, For books (first in a book note). Each row: a 36px `--tint` badge with a short code (S, In, VM, Co…), name, and parts separated by " · ". The current template's badge is filled `--primary`.
- Template parts: `h2` for sections, `h3` (Inter 600 15, `--ink2`) for sub-parts. Hints can sit on `p`, `li` and `blockquote`. In checklists the box stays and the hint shows after it.

## Links to book paragraphs (notes step 4)
- "Add a link" sheet (86% high): one search field (44px, 12 radius, accent ring on focus), placeholder "Search verses and your Library". No tabs.
- Results: Verse card (`--chip`, reference in `--ref`), then a label "Paragraphs · N" or "In your Library · N", filter chips (All · N, This book), groups with a book icon in `--primary`, the title and a count. Each hit: Literata 15 excerpt, match bold on `--tint`, then "Chapter · p. N" in `--muted` 12. "Show all N in this book" in `--primary`.
- Paragraph picker: back arrow, chapter title, chapter menu, radio cards (selected: `--primary` border on `--tint`), buttons "Back to results" or Cancel, and "Link · p. N".
- Book chip (`span.blink`): `--tint` fill, `--primary` text, 8 radius, book icon, " · p. N" in `--ink2`. It is one unit: tap opens the drawer, it is never edited letter by letter.
- Book drawer: label BOOK in `--primary`, book title, "Chapter · page N of T", the paragraph as a `--tint` mark with a 3px `--primary` left edge, text before and after, Unlink and Open in book.
- Reader mark: 8px `--primary` dot at the end of a linked paragraph, count in 11px `--primary` when more than one note. 28px button, labelled "N notes link here".
- Add to note (reader): New note first (filled `--primary` badge), then the five latest notes.

## Template builder (notes step 5)
- Templates sheet (86% high): header with ⋯ (Manage templates) and close, context line, search field, groups Pinned, My templates, then built-in groups. Row: badge, name, tags "Default" (`--ok` on `--ok-tint`) and "Mine" (`--primary` on `--tint`), parts line, and a 44px star (filled `--primary` when pinned). "New template" row at the end in `--primary`.
- Preview: back arrow, name, star; the template drawn as it will look, not editable; buttons Duplicate or Edit, and Use template.
- Builder page: close (×), title, Save (`.pill.pri`). Name field, "Show for" segmented control, part cards (12 radius, `--line` border; open card has a `--primary` border; sub-parts indented 24px). Card: grip (drag), 32px type tile on `--chip`, title and a muted line with type, hint and item count. Open card: Title, Hint, Items stepper, chips Sub-part, ↑, ↓, Remove (`--danger`). "Add part" is a dashed 48px button. Delete template at the bottom for your own templates.
- Manage page: Defaults (two menus), My templates (cards with Edit), Import and Share mine, then "Show in the list" with a switch per template.

## Study drawer tabs (verse and chapter)
- This verse: Words · Cross-refs · Commentary · Notes · People · Places · Events · Media · Library. Whole chapter: Outline · Notes · People · Places · Events · Background · Media.
- Tab labels carry a count ("People 5"). Empty People, Places, Events and Media tabs are hidden; Notes always shows. The tab bar scrolls sideways and keeps the selected tab in view. The selected shared tab stays selected when switching scope.
- Rows (`.st-row`, 60px): 36px `--chip` tile with the icon in `--ent`, name in `--ent` 600, one-line description in `--muted`, verses on the right in `--ref`.
- Places map (`.st-map`): `--chip` panel with a light grid, pins 12px `--ent` with a `--surface` ring, labels Inter 12 600, north arrow and scale in `--muted`, Jerusalem as a grey reference pin.
- Events timeline (`.st-tl`): 2px `--line` spine, this chapter's events with filled `--primary` dots and a `--tint` halo, before and after events hollow and grey. Date line 12px `--muted`, name 16 600, range in `--ref`.
- Reader notes remain in Library, Your notes and marks. The main tab is Devotion.
- Every data tab ends with a source line in `--muted` 12.

## Word by word Greek and Hebrew (Compare)

Added December 18, 2026. Mockup: John 10:1 to 3 and Genesis 1:1 to 2.

- Entry: Compare, right version "Greek and Hebrew". Header label reads Greek or Hebrew by testament.
- Control bar under the version names, 44px chips: three on/off chips, Transliteration, Meaning, Grammar. Each works alone; the original word always shows. Default: Transliteration and Meaning on. On: `--word` tint at 14%, `--word` text, check mark. Off: surface, `--ink2` text, plus sign. Transliteration reads "Translit." when the bar is 355px or narrower. No levels: one kind of control only.
- Phone: English verse first (reading font, reading size), then the original words below at full width. Words wrap like text. Do not use one word per row.
- Word block: original word in `--word`, 1.1em of the reading size (Hebrew 1.25em). Transliteration line 13px italic `--ink2`, right under the word. Meaning 13px `--ink`. Transliteration ranks above grammar. Use the word transliteration, not romanized or pronunciation. Grammar 10.5px `--muted`, one line, short tags.
- All chips off: plain flowing text, each word still tappable.
- Tapped word: tint and 2px ring in `--word` mix. The Words panel opens with an "In <ref>" card above the dictionary form.
- Hebrew: right to left. Glosses inside stay left to right (bidi isolate).
- Wide reading area (620px and up): English and original side by side, top aligned per verse.
- Credit line at the end of the chapter: STEPBible.org, Tyndale House Cambridge, CC BY 4.0.

## Reader top bar

Added December 19, 2026.

- Order, left to right: tabs, passage pill, version chip, view, Aa, Study. All touch targets 44px; the version chip is 40px tall.
- Tabs: shown only when 2 or more passages are open. Tabs icon with the count inside.
- Passage pill: `--chip` fill, reading font, chevron. Takes the leftover width.
- Version chip: outlined (`--line`), `--surface` fill, 13px bold, chevron. Hidden in Compare; the Compare row holds both versions.
- View: the icon shows the current layout (one page, two side by side, two stacked). Tapping opens the layout menu with a name and one-line hint per view.
- Study: book with a magnifying glass. Do not use an open book here; it reads as Library.
- While reading in Single view, the top and bottom bars slide away on scroll down and return on a small scroll up, a tap on the text, or near the top or end of the chapter.
- At 345px or narrower, drop the small arrows in the pill and version chip before shrinking anything else.

## Split view lower pane

Added December 19, 2026.

- The lower pane is docked (both panes scroll, Linked keeps them together) but looks like a drawer: `--surface`, 22px top corners, shadow upward, the standard grab handle.
- Header: title 17px bold with chevron (opens what shows below), a 13px `--muted` line under it, "Linked" as a tinted on/off chip (`--primary` at 12%), close.
- Resize by dragging the handle or header. Snap points: 1/3, 1/2, 2/3. No resize button.
- Below 1/5: tuck into a slim bar with title, "Tap or drag up to open", chevron up and close.
- Content blocks have no side border line; the red "Verses 1–21" label marks each block.

## Study tools (December 19, 2026)

### Parallels in the reader
- Under a Gospel chapter title: one pill, "Parallels: Mark 6 · Luke 9 ...". Chip color, ref color text. Tap opens the Study drawer on the Parallels tab.
- At the verse where a shared event starts: a small line "Also in" in muted 13px sans, then each reference as an underlined ref-color link. It sits after the section heading and before the verse.
- A parallel opens in the Split view lower pane. Title is the reference, subtitle "Parallel account · BSB". Panes are not linked. The Link chip says why if tapped.

### Library study tools
- Three equal cards under the library search box: Concordance, Topics, Study charts. Icon in primary color, label in 14px semibold.

### Shared page parts
- Search field: chip background, 46px tall, 14px radius.
- Letter strip: 34px square keys, chip background, selected key in primary.
- List rows: 48px minimum, line below, name in 15px semibold, count or number in muted 13px.
- Verse lines: reference in ref color 13px sans, verse in the reading serif at 15px, the matched word bold on the tint color.
- Error box: chip background, message, then a "Try again" pill. Loading text in muted 14px.
- Sources line at the bottom of each page in muted 12px.

### Concordance
- Tabs English, Hebrew, Greek as chips. English: A–Z strip, rows "Word {count}". Word entry: big word in proper case with the count in braces, filter chips by original word, then verse lines with a Strong's chip on the right in word color.
- Hebrew and Greek: chips "By number" (ranges of 500) and "A–Z". Dictionary entry: Strong's label, the word large in word color, transliteration and gloss, Meaning card, "How the KJV translates it" chips, "Every use" list.

### Topics
- Search, Recent chips, A–Z strip, rows with topic name and "N subtopics · N refs".
- Topic page: title, Open all and Close all pills, subtopic cards that open to verse lines, "See ..." links in ref color.

### Study charts
- Harmony: filter chips, one card per event with a four-cell row (Matt, Mark, Luke, John). Cells with a reference use the tint color; empty cells show a dash on chip color.
- Compare accounts: one card per Gospel with the passage text, Read, and "With Mark below" to open Split view.
- Money and weights: Coins or Weights chips, amount box, unit chips, result card with "About N days' wages", then a Reference list with KJV names and verse notes.

### Global search
- Empty state: Recent list with a clock icon, pin and remove buttons, "Clear all" (pins stay), Try chips, one help paragraph.
- Results: "Search in" chips with counts, then sections in this order: Bible, Words, People and places, Topics, My notes, Commentary, In your books, In the catalog. Each section shows a few rows and "See all N".
- Spelling help line at the top: "Nothing matched ... Showing results for ...".
- Banner on chip color while books download or when offline. No results card with four tips.

## Search round 2 (December 19, 2026)

- The Search tab puts the cursor in the search box. The X clears the box and keeps the cursor there.
- Results show while typing. Spelling help waits for a pause of about a second and only suggests close matches.
- A reference shows a Go to card, then every resource for that verse or chapter. An ambiguous code like G43 also shows "Or the Strong's number".
- "Menus and tools" results open settings, pages and tools, such as Dark mode.

## Profiles: people, places and events (December 19, 2026)

- Header card: kind chip (Person in primary tint, Place in `--ent` on `--ok-tint`, Event in `--word` on `--chip`), then up to four fact tiles on `--chip`. A place name in a tile is `--ent` and opens that place.
- Tabs are chips in one scrolling row with a faded right edge. Every tab with more than one item shows its count: "Family · 14". About has no count.
- AI text always carries the "Made with AI" pill (`--word` on `--chip`) and a source line under it. Easton's entry sits in its own card, closed by default.
- Family: parents, then the person among brothers and sisters (the person has a 2 px primary border), then a card per wife with her children. Names drop the bracketed note, such as "(brother of Abraham)".
- Life and Events use a timeline: a 2 px `--line` rail and hollow primary dots.

## Map (December 19, 2026)

- Ancient style: parchment land, blue-grey water with wave marks, italic serif labels, the selected place in deep red with a halo, a compass, and a two-line scale bar (km and mi). These map colors are fixed art colors and do not follow the theme.
- Distances always show both units: "5.6 km · 3.5 mi". Miles come first when the phone language is en-US or en-GB.
- Full map: tools as pills at top left (Distance rings, Measure), zoom and "back to the place" buttons at the right, a bottom sheet with the place, its three nearest places with distance and walking time, Open profile and Google Maps. The map keeps the selected place above the sheet.
- Measure is a straight line and says so. Walking assumes 4.5 km/h (2.8 mph); a day's journey is about 30 km (19 mi).

## Harmony and Concordance (December 19, 2026)

- Harmony: search box, then group chips with counts (Timeline first). Events sit on a timeline under period headers in primary caps with the date range and count on the right. Each event: title (opens the side-by-side accounts), a group tag on `--chip` in the Timeline view, "All four" in `--ok`, a muted line with year and place, then plain reference links in `--ref` separated by a middle dot. No boxes.
- Reference links from Harmony, profiles and Concordance open the reader with a Back button to where you were.
- Concordance: no letter grid. A right-edge index (A–Z, or number range starts for Hebrew and Greek) in primary at 10.5 px; the current letter is a filled pill. Sliding shows a 76 px round letter bubble on `--bar`. A pinned letter header sits above the list, and a "Next: B" link ends each letter.
- Dictionary words show in proper case (Aaron, Abase), not capitals.

## Search round 3 (December 19, 2026)
- No uppercase text anywhere. Labels and section names use proper case, such as "Section headings · 13".
- Suggestions: a white card under the box, 20 px corners, rows 60 px with a round 38 px icon. Person `primary` on `tint`, place `ent`, event `link`, topic `word`, heading and search on `chip`. The typed letters are bold. The last row "See all results for …" sits on `chip`. The results behind are covered by `bg` until the list closes.
- Best match card: label "Best match" in `primary`, name in Literata 24, kind line muted, two fact tiles on `chip`, pills Open profile (primary), Family · n, Map. One line of buttons, no wrapping.
- Did you mean card: same card, label "Did you mean Elijah?", one plain sentence, Search pill (primary), profile pill, then a link "Every use of Elias in the KJV ›".
- Empty Search: the Pick up where you left off card (#B42D4E, white text, white Read pill), Recent, From <chapter>, Try. Chips wrap.
- Bible results: a two-part switch Best match or Bible order, then book group chips with counts. One X in the search box.


## Devotion (approved December 21, 2026)

- One dominant action in the tinted Today card: New devotion, Continue devotion for an unfinished entry, or View today’s devotion for a completed entry. No duplicate filled header button. Scripture reference uses `--ref` with its edition label. The bottom navigation uses a 24px outline heart with the visible Devotion label.
- Recent entries use date, method chip, reference, title, summary, and Draft/Completed text. View all opens history, with template filters and a secondary New devotion action. Show more for older entries. Existing notes are retained.
- New devotion uses the shared bottom sheet. Pick today's verse, a single custom Bible verse, or no verse. Choose or search templates, preview the actual template and confirm Use template. Preview never creates an entry. Keep the existing note editor and its research links.
- Editor: title Devotion; status Saving… then Saved only after the notes transaction completes. Failed writes use the danger panel and Retry save, keep the editor and draft open, and never make Done report success. Back saves a draft; Done records completion after a successful save.
- All theme components use the contrast rules in section 2; decorative separators are intentionally subtle. No hardcoded white on dark primary or danger fills.
