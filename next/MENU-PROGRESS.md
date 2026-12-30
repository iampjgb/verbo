# Side menu and updates in the trial: where the work stands

Branch `side-menu`, made from `next` at e0c6f5f4. The owner asked on December 30, 2026: build the left side menu and the update notice into the trial, 100% identical to the live app in look, feel and function. **Nothing goes to `next` or the live trial without the owner's yes; pictures first.** Commit after every working step.

## The way it is built
- The live app is taken over as it is, not drawn again: `next/tools/menu.mjs` takes the page text (`index.html`), the styles and the code (`app.js`) of the menu and every page it opens, and writes them to `next/src/menu/`. Run it again when the live app changes: `node --expose-internals next/tools/menu.mjs -v`.
- A small host in `next/src/menu/` draws that page text with React inside a shadow root, so the live app's styles and Tailwind don't touch each other. It gives the code the trial's own storage (`vnext-`), never the live app's.
- Pages: the menu, Reading plans (with own plans), Calendar, Offline and backup (with the lock, restore, erase), Settings and Text and display, Quick tour, About and sources, All updates, Privacy, Your details, Daily reminder, Share Verbo, the update notice. Send feedback shows only when the live app has a form (`FB_FORM` is empty now).

## Done
- The tool finds and cuts out the page text.

## Next
1. The tool: the code with everything it needs, and the styles.
2. The host: drawing, storage, moving between pages; the menu button on Home, Library and Journal.
3. Updates: `sw.js` answers with its version, `whatsnew.json` of the trial, the notice with Later and Update.
4. `tests/menu.py`: each page beside the live app, picture against picture, in Chrome and Safari's engine.
5. Pictures for the owner, then ask before it goes to `next`.
