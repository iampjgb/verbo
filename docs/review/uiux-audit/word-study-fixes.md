# Word study, Aramaic, side by side and swipe (December 19, 2026)

Zee reported that the Word study page for Strong's H7919 was blank on the live app (v3-proto-59-study). It was a real bug, not an old cached version. The fix and four related asks are in the PR from branch `wsfix` into `v3`.

## What was wrong

The Study drawer's Words tab, new in #92, opens a Word study page for every verse. Outside John 3 the page looked the word up only in the small built-in list, which has no Hebrew words and only some Greek ones, so it came up blank. The credit line always named Strong's Greek Dictionary, even for Hebrew.

## What changed

1. **Word study:** every Greek, Hebrew and Aramaic Strong's number opens with its meaning, built from the full STEPBible.org lexicon once it loads. The exact sense that was tapped is kept, so the Abijah of 1 Kings 14:1 opens as the son of Jeroboam. Senses show as a list. The credit names the Hebrew and Aramaic or Greek lexicon, the chip names the language, and an empty KJV line is hidden.
2. **Aramaic:** the word-by-word view labels Aramaic verses (Daniel 2:4 to 7:28, Ezra 4:8 to 6:18 and 7:12 to 26, Jeremiah 10:11). The version button says Aramaic, or Hebrew and Aramaic, for those chapters, and the version list calls the original text "Hebrew, Aramaic and Greek".
3. **Side by side:** on phones it keeps the transliteration, meaning and grammar, in smaller type, instead of hiding them.
4. **Search in another version:** opening an Ang Dating Biblia result already switched the reader; now a note says "Now reading Ang Dating Biblia" with Back to BSB.
5. **Swipe:** swipe left for the next chapter and right for the previous one in compare, side by side and split views. The single view keeps its page curl.

## Checks

- All 22,746 lexicon entries (9,649 Greek, 12,244 Hebrew, 853 Aramaic) open with a meaning and the right credit; every Aramaic entry is labeled Aramaic.
- Aramaic labels checked in Daniel 2, 3, 7 and 8, Ezra 4 and 7, Jeremiah 10, Genesis 31 and Psalm 23.
- Swipe checked in compare, side by side and split; a vertical swipe and the first and last chapters do nothing.
- The four earlier test suites (53 checks) match the build before this change, apart from one timing number and the backup-restore timing quirk seen before.

## Before and after

![w1-h7919](img/word-study/w1-h7919.png)

![w2-aram-word](img/word-study/w2-aram-word.png)

![w3-name-sense](img/word-study/w3-name-sense.png)

![w4-dan3-il](img/word-study/w4-dan3-il.png)

![w5-dan2-il](img/word-study/w5-dan2-il.png)

![w9-side-dan2](img/word-study/w9-side-dan2.png)

![w7-side-mark2](img/word-study/w7-side-mark2.png)

![w8-side-320](img/word-study/w8-side-320.png)

![w10-asawa-open](img/word-study/w10-asawa-open.png)

# Side by side spacing (December 19, 2026)

With transliteration, meaning or grammar on, side by side showed one Hebrew word per row and left the English column mostly empty. The English now gets 40% of the width and the original 60%. Hebrew words sit in an even grid, two per row on phones, with long labels wrapping under each word. Greek keeps its natural spacing with the extra room.

![Genesis 2](img/side-by-side/b1-gen2-ip14.png)

![320 px](img/side-by-side/b2-gen2-se1.png)

![Mark 2](img/side-by-side/b3-mark2-ip14.png)

![Daniel 2:4](img/side-by-side/b5-dan2-tag.png)

![Tap a word](img/side-by-side/b6-tap.png)

Switching the version or the reading view now keeps the verse that was at the top, in every view. Opening a passage at a verse also lands on it in compare and split views.

![Keep the verse](img/side-by-side/b7-keepverse.png)

# One Word study sheet (December 19, 2026)

Tapping a word opened a sheet, then a Dictionary page and a Word study page that repeated the same word, gloss and meaning; Back from those pages closed the sheet. Now one sheet holds it all, in tabs: This verse, Meaning, Stats, Every use and Related. Back steps back inside the sheet.

![Before](img/word-sheet/before.png)

![After, Hebrew](img/word-sheet/after-hebrew.png)

![After, Greek, Aramaic, Related](img/word-sheet/after-more.png)

## Update button and What's new (PR 98 into v3)

Before: the update bar sat under pages and drawers. On About and sources, or with the Study drawer open, a new version was found but Update could not be tapped.

![Before: About and sources, no Update button](img/updates/before-about.png)

After: the bar sits above pages and drawers, with Later. About and sources shows Update now and a What's new list.

![After: About and sources](img/updates/after-about.png) ![After: bar over the Study drawer](img/updates/after-study.png) ![After: What's new](img/updates/after-whatsnew.png)

## Study drawer tabs and half stop (PR 100 into v3)

Before: Topics, Media and Library sat off the right edge of the Study tabs, with nothing to show they were there. The lowest drag stop was 55%.

![Before](img/study-drawer/before.png)

After: a fade and an arrow on each side that has more tabs, and the selected tab kept in view. Dragging down stops at half the screen, with the colors kept.

![After: open](img/study-drawer/after-open.png) ![After: scrolled](img/study-drawer/after-scrolled.png) ![After: half](img/study-drawer/after-half.png)

## Word study sheet height (PR into v3)

Before: the sheet changed height with each tab (Meaning 59%, Related 34%). After: 88% on every tab, 50% when lowered, with tab arrows.

![Before and after](img/word-sheet/height-before-after.png)

## Cross-ref and event drawer (PR into v3)

Before: tapping a cross-ref or an event closed the Study drawer and jumped to the chapter; an event had no way back. After: a small verse drawer over the Study drawer, with arrows through the list, Open chapter, and Back to the same tab.

![Cross-ref drawer](img/xref/xref-drawer.png) ![Event drawer](img/xref/event-drawer.png)

## Study drawer verse (PR into v3)

Before: 2 lines and Read more. After: up to 5 lines in the Bible text type, and a smaller This verse or Whole chapter switch.

![Before and after](img/study-verse/before-after.png)

## Page turn in Compare and Split (PR into v3)

![Mid-turn in Compare and Split](img/page-turn/compare-split.png)
