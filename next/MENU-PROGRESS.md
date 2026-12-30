# Side menu and updates in the trial: where the work stands

Branch `side-menu`, made from `next` at e0c6f5f4. The owner asked on December 30, 2026: build the left side menu and the update notice into the trial, 100% identical to the live app in look, feel and function. **Nothing goes to `next` or the live trial without the owner's yes; pictures first.** Commit after every working step.

**Changed at 8:56 PM (the owner, after the comment on pull request 430): write the menu and its pages as React components with Tailwind.** The copied version worked at commit f6c9b26; its code was taken out again and is only in that commit.

Read `next/CLAUDE.md` first: the guide for the whole rebuild.

## How the rebuilt one works
- `src/menu/frame.tsx`: a page (`Page`), a low drawer (`Low`), rows, switches, the custom list for choices, the sliding rows. Sizes in px, letters in rem (the app's text size is the size of `<html>`), as in the live app.
- Every page and drawer of the menu is an address: `#menu`, `#menu/settings`, `#menu/plans/...`. `lib/nav.ts` keeps the page under it, so the phone's Back takes one step at a time.
- `src/lib/display.ts`: theme by itself, brightness, the size of the app's text.

## Checks
`tests/menu.py` (each page beside the live app, picture against picture) and `tests/menudo.py` (what everything does). `trial.yml` runs everything.

## Who does what (comment on pull request 430)
This branch: the side menu and all its pages, Home, Journal, `App.tsx`, `sw.js`, the update notice, `lib/store.ts`, `lib/nav.ts`. The other session, on `study-pages`: people and places, events, things, genealogy, media, concordance, most used words, study charts, letters, Hebrew calendar, food and trivia. Bring in the newest `next` before adding to it.

## Rebuilt so far (9:59 PM)
Everything is written in React and Tailwind: `menu/` (frame, Menu, Drawer, Settings with Edit Study, Small, Calendar, Share, Plans with `plan.ts`, Offline, About), `offline/` (what is saved, saving and removing), `backup/` (whole backups in the live app's shape, the lock), `lock/` (app lock), `updates/` (the notice).

Beside the live app in eight looks (phone in Paper and Dark, small phone in White, tablet, phone on its side, computer, large and largest text): every page is the same, but for a few dots at the edge of an icon and the clock in the reminder's time box, which only a computer draws. All steps of `menudo.py` pass in Chrome.

The passing message (toast) now has the live app's look. Its button is a little faint in the Cream look, as in the live app, so the accessibility check of Memorize leaves that button out.

Right to differ: the version and its news, the MB saved, and no "Two pages side by side" row, since the trial has no second column yet. The Tabs square says tabs aren't part of the trial. "Add to my calendar" on a plan only shows a message, as it does in the live app. From a live backup, what the trial can't show (Margin Bible, bookmarks, videos, books without a file) is kept aside and goes back into the next backup.

## With the other session's work (10:35 PM)
`notes/live.ts` and `carry.ts` (bringing things over from the live app) came in with `next` 85e5b14. Both ways of reading a backup now share `sort()` in `notes/backup.ts`; the carry brings all reading plans, since the trial keeps several (`vnext-plans`). The thin lines between rows are drawn in the background (`line-t`, `line-b`, `line-l` in `styles.css`), as `tests/stripes.py` allows no border on one side.

## Joined
The owner looked at the pictures and said yes on December 30, 2026, 10:11 PM. This branch is joined to `next`; new work goes on a new branch.

## Seen on the live site, 11:05 PM
The offline copy asked for `data/embed.json`, which version 364 of the live app renamed to `embed2.json`; the trial doesn't use either. It is out of `src/gen/warm.json` (version trial-7-offline, waits for the owner's yes). `next` still holds the older data of `main`: compare `src/gen/warm.json` with `main` before every publish.
