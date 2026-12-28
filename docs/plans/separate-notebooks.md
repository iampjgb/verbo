# Separate notebooks

**Status:** plan only. Nothing is built. Order: 2 of 3.

## What it does

More than one notebook, each with its own name, cover and usual paper. For example: Sermons in black leather, Prayer in green linen.

## What we have now

- One notebook that shows all notes and devotions, the newest last (`nbkNotes`).
- One cover for everything (`verbo-nbkc`). Paper is kept with each note (`bp`).
- Folders for notes, up to three levels (`verbo-folders`, `nfAll`). A note keeps its folder in `fold`.

## Main decision

**A notebook is a folder with a cover.** We do not add a second way to sort notes. A folder gets two more fields: `cv` for the cover and `bp` for the usual paper. Notes stay where they are, and backups already carry folders.

## Steps, one version each

1. **Cover for a folder.** In "Cover and paper", the cover applies to the notebook you are in. Notes without a folder stay in the first notebook, called "My notebook".
2. **Only this notebook's pages.** Swiping and the Pages list stay inside the notebook. A new page starts in it.
3. **A shelf.** In Journal, a view with the covers side by side. Tap one to open it at the last page you used.

## Rules

- Renaming or deleting a notebook never deletes notes. Deleting puts them back in "My notebook".
- An older backup without covers restores with brown leather.
- A folder inside a folder shows as part of its parent's notebook, until you give it a cover of its own.

## Done when

- Each notebook opens with its own cover and page, on phone and tablet.
- Moving a note to another folder moves it to that notebook, with its handwriting in place.
- A backup made before and after gives the same notes, folders and covers.

## Not in this plan

Sharing a notebook, a picture of your own as a cover, printing a whole notebook.
