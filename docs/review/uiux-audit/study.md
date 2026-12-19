# Study drawer and interlinear review

Tested on `v3` at `076e83e`, simulated iPhone 14, on John 3:16, Romans 8:28, Psalm 23:1 and Obadiah 1:3, every tab, verse and whole chapter.

**Score:** 6 out of 10. The drawer itself is well made. Outside John 3 most of it is empty.

## Fix first

1. **Words, Cross-refs and Commentary work only in John 3 (P1).** In every other chapter, 1,188 of 1,189, all three tabs say "Word study, cross-references and commentary for this chapter are not in Verbo yet. They are ready for John 3." The Greek and Hebrew words for the whole Bible already ship with the app (`data/ilx`, used by Compare with Greek and by Search), so the Words tab could show them for every verse today.
   ![](img/study/s01-words.png)
2. **The chapter outline works only in John 3 and says "in the prototype" (P2).** Every other chapter's Outline says "The outline is filled in for John 3 in the prototype." Matthew Henry's tab and the Church fathers page use the same wording. People reading the app shouldn't see the word prototype.
   ![](img/study/s02-outline.png)
3. **Empty tabs still show (P3).** Words, Cross-refs and Commentary appear first even when all three are empty, so the first thing a person sees in most chapters is the same "not in Verbo yet" message.

## Works well

- People, Places, Events and Topics fill in for every chapter (Romans 8: 63 topics; Obadiah 1: 6 people, 11 places).
- Notes on the verse and New note are one tap away.
- Highlight colours, bookmark, previous and next verse, and Close sit together at the top. No button in the drawer is smaller than the 44-point minimum.
- Android Back closes the drawer, then leaves Read, as people expect.
- John 3's word list is clear: Greek, transliteration, meaning and Strong's number on one line each.
- The interlinear in Compare now has the Greek for every New Testament verse (fixed in #89).

## Only a real phone can check

- Swiping the drawer down to close and dragging it taller.

## Suggested fixes

1. Fill the Words tab from `data/ilx` for every verse, Greek and Hebrew, with the same rows as John 3.
2. Add cross-references for the whole Bible from a public dataset, such as the OpenBible.info cross-references (CC BY), with the most-voted first.
3. Add Matthew Henry's commentary for the whole Bible (public domain) as data files loaded per book.
4. Until then, hide Cross-refs and Commentary where they are empty, and open the drawer on the first tab that has something.
5. Replace "in the prototype" wording with what the person can do, or hide the Outline where there is none.
