# Speed: before and after

Pull request #90 into `v3` (branch `audit-speed`). Not merged and not published.

Before is `v3` at `fce9f94` (with #89). Lighthouse 12, mobile, simulated slow 4G and a slowed CPU, served with gzip like GitHub Pages, median of 3 runs.

| Lighthouse, mobile, simulated slow 4G (median of 3) | v3 now | Extras moved out | Also skip second download |
|---|---|---|---|
| Performance score | 42 | 48 | 53 |
| First text on screen | 3.8 s | 2.6 s | 2.6 s |
| Main content on screen | 7.8 s | 6.9 s | 5.4 s |
| Time the page can't respond | 1.40 s | 1.34 s | 1.15 s |
| Bytes downloaded | 1,321 KB | 1,124 KB | 826 KB |

## What changed

1. The built-in extras (starter KJV, ASD and ADB chapters, Matthew Henry on John, the Ephesians and Deuteronomy research drafts, word-by-book counts) moved from `index.html` to `data/embed.json`, loaded right after start. `index.html` went from 1.89 MB to 1.12 MB.
2. The page loader no longer downloads the page a second time on start.

## Checked

The same results as `v3` for every check from #88 and #89 and the notes checks. Versions, commentary, research drafts and word-study counts show, also while the extras are still loading and offline after install. Split view scroll stays in sync. Crawl of 42 screens on two phone sizes: no page errors.

## Only a real phone can check

- How much faster it opens on a mid-range Android.
- The first install on a slow connection.

## Still slow

About 1 second of the remaining wait is the page loader (`support.js`) and React drawing the screens. Cutting that needs changes to the loader itself.
