# The switch: moving people from v3 to the rebuilt app

Nothing here is published until the owner says so. Today `/v3/` serves `main` (the live app) and `/next/` serves this folder as the trial.

## What is built

- **Build for /v3/:** `VERBO_SWITCH=1 npx vite build --outDir dist-v3`. The page is `index.html`, named Verbo, with the live app's manifests and icons, so a Home Screen app keeps its id, its start address and its storage. Without the variable, the trial builds as before.
- **The folder for /v3/:** `tools/switch/assemble.sh <main> <dist-v3> <out>` keeps the data, fonts, icons and the two manifests from `main` (`keep.txt`) and puts the new app in place of the live app's code.
- **First open:** the live app's app lock comes over and shows first, then its notes, unsaved writing, highlights, settings and saved audio come over by themselves, before the app shows (`src/switch/boot.ts`). Its data is only read and stays as a spare until the person taps Remove the earlier copy in Offline and backup.
- **Later opens:** when an old window of the live app saved something after the move, it comes over at the next start.
- **Offline:** the worker answers `./` and `index.html`, serves the Bible data inside its own folder, reuses the live app's saved data instead of downloading it again, names its cache like the live app's so the root page still finds it, and reopens the live app's old windows when it takes over.
- **Erase:** at /v3/ it removes both apps' data on the device, and other open windows stop saving.

## To switch (the owner's word first)

1. Merge `next` into a release with all checks passing (`switch` and `switch offline` in `trial.yml`).
2. In `.github/workflows/pages.yml` on `main`, build `next/` with `VERBO_SWITCH=1`, run `assemble.sh` with the checkout of `main`, and publish its output at `site/v3` instead of the `main` checkout. Keep the live app's last version on a branch for going back.
3. Try it on a real iPhone and Android phone, installed on the Home Screen, before telling anyone.
