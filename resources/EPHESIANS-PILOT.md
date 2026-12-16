# Ephesians Library pilot (experimental, not deployed)

Base branch: v2. The separate GitHub Pages preview is published by main's deployment workflow; production V2 source is not merged. The pilot adds a Library card for Ephesians: Verse-by-Verse Exegesis. Select it online to download the JSON, then it reuses Verbo's existing fPut, imports metadata, EPUB-like internal reader, CX.sec passage index and fUrl storage layer. It does not require EPUB parsing or heuristic passage recognition.

## Scope
- 155 original explanatory notes extracted from the earlier study edition, all six chapters; cross-references, OSIS identifiers and bibliography.
- This is an illustrated AI-assisted editorial draft, not an independent scholarly review. Version 2 adds five original offline SVG illustrations, three tables, and two licensed historical photographs when the deployment can retrieve the original JPEGs. Use Verbo's installed Bible text for Scripture; no new translation corpus is bundled.
- Existing imports, notes, audio and Bibles are not changed by the installer.
- The internal record is tagged epub solely for compatibility with the existing reflowable reader. The downloaded source itself is JSON, not EPUB; no portable file-picker integration in this pilot.
- CX.sec is an exact verse index; CX.ref reverse reference index is deliberately empty in this pilot. Bibliography is rendered as text.
- No changes to deployed /v2/ until reviewed/merged and published.
- Existing fPut fallback can leave unregistered data if storage fails midway. Follow-up: atomic transaction, repair if metadata exists but blobs were evicted, asset cleanup, integrity checksum, native resource type and portable BRP workflow.

## Review/build
Source: src/Verbo.dc.html. For inspection only, app.js was mechanically patched using the same installer and corresponding render binding; no full build run in this environment. index.html, sw.js and version.json use a new matching preview version. tools/build.mjs copies resources/ to its output. Rebuild from source using your established Claude build environment, rather than treating the patched generated bundle as authoritative. Existing build depends on the original blobmap paths and installed tooling.

## Tests performed in a JS isolate
- 155 unique, valid OSIS IDs, counts 23/22/21/32/33/24.
- Mock fetch/storage/app-state test: first install creates one book with 6 chapters and bibliography, 155 verse sections, Ephesians 2:8 and 6:24 exact lookup; repeat open performs no new fetch and creates no duplicate.
- Negative mock tests: missing verse, duplicate, wrong OSIS ID, network failure and storage failure do not register a book.
- JavaScript syntax of preview bundle and worker; source/preview installer match; matching version strings; build copy rule present.

## Required real browser acceptance tests (not yet run)
1. Serve this branch from a separate localhost origin, or isolated preview host, not production. Open Library and select Ephesians. Verify content and the offline installed label.
2. Reload; disconnect network (including disabling browser network). Reopen Library and open the book; switch chapter and use Contents. Check citations and cross-references.
3. Select Ephesians 2:8 in Bible reader; verify commentary entry and split-view search. Navigate to last verse 6:24.
4. Reopen installed title while offline; ensure no duplicate. Test removal, reinstall, interrupted network and quota exhaustion. Verify old imports, notes and installed Bibles are unchanged.
5. Test iPhone Safari/PWA, Android Chrome, desktop Chromium, light/dark mode, small-screen reading.
6. Compare all rendered content against resource JSON; check AI labeling and licensing before publishing.

## Rollback
Close this draft PR and delete the experimental branch if unwanted. If ever merged, revert the merge/commit (do not reset or force-push shared branches). Installed pilot content can be removed from the existing Library entry; blob garbage collection is follow-up work.

## Illustrated edition
- Uses inline SVG image data URIs for five original educational visuals; these remain offline with the saved book. Tables have horizontal overflow handling.
- Photos: Norman Herr (public domain) and Metuboy (CC BY-SA 4.0), downloaded at publication time from verified original Commons URLs. Failed photo downloads are displayed as source links rather than falsely claiming an image is installed. Successful JPEGs are saved in IndexedDB with the commentary. Attribution and license links are visible.
- Installing v2 replaces the v1 pilot record only after successful storage. Old blobs are not garbage-collected yet.
- Mock test passed: 155 verse index entries, 5 SVGs, 3 tables, 2 mock photo blobs, and existing unrelated imports preserved. Actual browser rendering and offline behavior remain to be tested.
