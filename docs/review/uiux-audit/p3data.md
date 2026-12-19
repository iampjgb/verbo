# P3 items and fact-check data: before and after

Pull request #89 into `v3` (branch `audit-p3-data`). Merged and published on Dec 19.

Before is `v3` at `86d6133` (PR #88 merged). After is the branch. Every check used the same steps on both, in a simulated iPhone 14. A crawl of the 42 main screens on iPhone 14 and Pixel 7 sizes found no page errors and no sideways scrolling.

## Results

| Item | Before | After |
|---|---|---|
| 22. Broken requests on launch | 8 | 0 |
| 23. Android (maskable) icons saved for offline | No | Yes |
| 24. `G26` in Search | Opens Genesis 26 | Finds the Greek word agape |
| 24. `Mt 5:3-12; Lk 6:20` | No results | Opens Matthew 5:3, Luke 6:20 under Also |
| 24. Testament filter on a new search | Stays on New Testament (58 results) | Back to All (127 results) |
| 24. `faith hope love` words marked | 4 | 13 |
| 24. Swapped letters: `fiath`, `mecry`, `pharoah`, `beleive` | Fifth, Merry, Pharosh, nothing | Faith, Mercy, Pharaoh, Believe |
| 25. Redraw while results show (4x slower CPU, median) | 119 ms | 78 ms |
| 26. Empty checklist | Saves "Untitled note" | Nothing saved |
| 26. Undo after picking SOAP | Block gone, picker still says SOAP | Picker back to Blank |
| 26. X on a block you wrote in | Removed at once (Undo toast) | Asks first |
| 28. 1,000 notes | 1,000 cards drawn | 100, then Show more notes |
| Data: Romans 16:25-27, John 7:53 and 6 more verses | No Greek words | 115 Greek words added |
| Data: Psalm titles | Read as verse 1 in 116 Psalms | Shown above verse 1 |
| Data: Psalm 119 letters | None | ALEPH to TAV |
| Data: blank verses (Matthew 17:21, 1 more) | Bare verse number | Short note on why |
| Data: event verse lists | 106 cut at 30 | Full (Creation: 30 to 34, Genesis 1:1 to 2:3) |

## Pictures

![](img/p3data/p03-g26.png)
![](img/p3data/p04-two-refs.png)
![](img/p3data/p05-filter.png)
![](img/p3data/p06-highlight.png)
![](img/p3data/p08-swapped-letters.png)
![](img/p3data/n03-empty-checklist.png)
![](img/p3data/p09-undo-template.png)
![](img/p3data/p10-remove-block.png)
The After picture is taken after choosing Cancel on the question "Remove the SOAP block and what you wrote in it?". The question itself is a phone dialog and doesn't show in a screenshot.
![](img/p3data/p11-1000-notes.png)
![](img/p3data/p12-psalm-title.png)
![](img/p3data/p13-psalm119.png)
![](img/p3data/p14-blank-verse.png)
![](img/p3data/p15-romans16-greek.png)
![](img/p3data/p16-creation-event.png)

## Updates on phones that already have the app

The changed data files were saved on phones for offline use. The service worker now uses a new data version. On update it fetches the changed files again and keeps everything else the person saved. Checked: a copy with `86d6133` and Psalm 3 saved, then updated to the branch, shows the new Psalm 3 and the full Creation event.

## Only a real phone can check

- Item 29: the app now asks the browser to keep its data on the first note save. The test browser never grants this, so check on a real phone (Settings, Storage, or a note that survives low storage).
- Item 23: the maskable icon shape on an Android home screen after install.
- The update path above on an installed app, including the update prompt.

## Still open

- Item 21, speed: its own pull request, next.
- Item 27, a mixed import naming the failed file: already fixed in #88.
- Spelling help still misses words two slips away, such as `shepard` for shepherd.
- From the fact-check in #86: the 64 misplaced verse lines (H2) and the BC dates (H3) are not in this pull request.
