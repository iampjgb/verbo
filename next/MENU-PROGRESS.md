# Side menu and updates in the trial: where the work stands

Branch `side-menu`, made from `next` at e0c6f5f4. The owner asked on December 30, 2026: build the left side menu and the update notice into the trial, 100% identical to the live app in look, feel and function. **Nothing goes to `next` or the live trial without the owner's yes; pictures first.** Commit after every working step.

**Changed at 8:56 PM (the owner, after the comment on pull request 430): write the menu and its pages as React components with Tailwind.** The copied version (`tools/menu.mjs`, `src/menu/live/`, `src/menu/Host.tsx`, `src/menu/db.ts`) was finished and worked at commit f6c9b26. It is only something to compare with, and goes away part by part as each page is rebuilt.

Read `next/CLAUDE.md` first: the guide for the whole rebuild.

## How the rebuilt one works
- `src/menu/frame.tsx`: a page (`Page`), a low drawer (`Low`), rows, switches, the custom list for choices, the sliding rows. Sizes in px, letters in rem (the app's text size is the size of `<html>`), as in the live app.
- Every page and drawer of the menu is an address: `#menu`, `#menu/settings`, `#menu/plans/...`. `lib/nav.ts` keeps the page under it, so the phone's Back takes one step at a time.
- `src/lib/display.ts`: theme by itself, brightness, the size of the app's text.

## Checks
`tests/menu.py` (each page beside the live app, picture against picture) and `tests/menudo.py` (what everything does). `.github/workflows/menu-quick.yml` runs them on every push of this branch and prints the pictures into its log. It goes away before the branch is joined.

## Who does what (comment on pull request 430)
This branch: the side menu and all its pages, Home, Journal, `App.tsx`, `sw.js`, the update notice, `lib/store.ts`, `lib/nav.ts`. The other session, on `study-pages`: people and places, events, things, genealogy, media, concordance, most used words, study charts, letters, Hebrew calendar, food and trivia. Bring in the newest `next` before adding to it.

## Rebuilt so far
Written, not built or compared yet (next step: push, read the build in `menu-quick.yml`, fix, compare): `menu/frame.tsx`, `Menu.tsx`, `Drawer.tsx`, `Settings.tsx` (with Edit Study), `Small.tsx` (Your details, Daily reminder, Quick tour), `Calendar.tsx`, `Share.tsx`, `lib/display.ts`, `lib/stx.ts`, `ui/hap.ts`. Still to connect: `App.tsx`, `menu/open.tsx` (now `menu()` in `lib/nav.ts`), the test paths in `menu.py`.

Still to write: `Plans.tsx` (with own plans), `Offline.tsx` (saving, backup, lock, restore, erase), `About.tsx` (About, All updates, Privacy), the update notice, the backup in the live app's shape.
