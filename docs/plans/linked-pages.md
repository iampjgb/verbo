# Linked pages, like Logos

**Status:** plan only. Nothing is built. Order: 1 of 3.

## What it does

Several open pages follow the same verse. Move to a verse on one page and the others in its group go there too.

Example on a tablet: Bible at the left, commentary in the middle, your notes at the right. Scroll to Daniel 5:23 in the Bible. The commentary opens at that verse, and the notes page shows notes that mention it.

## What we have now

- Two pages side by side (`SB` in `index.html`): the left page is the app, the right page is the app again in a frame.
- One link setting for the pair (`SB_L`): Not linked, Same passage, Links open on the other side.
- "Same passage" follows the chapter. v335 makes it follow the verse.

## Steps, one version each

1. **What a page can follow.** Give each kind of page one answer to "go to this verse": Bible, Compare, Margin Bible, commentary, a Bible book in the Library, notes. Pages that cannot follow say so.
2. **Groups.** Each page gets a letter: A, B or none. Pages with the same letter follow each other. Two pages keep today's three choices, so nothing is harder than now.
3. **A third page.** Only where each page keeps at least 360 px. That means a large tablet held sideways, or a computer.

## Decisions

- **A third page is the app a third time.** It uses more memory. Step 3 starts with a memory test on a real iPad. If it is too heavy, we stop at two pages with better links.
- **Who leads:** the page you last touched. The others follow and never answer back.
- **Phones:** no change. There is room for one page.

## Done when

- Scrolling one page moves the others to the same verse within half a second, with no jumping back and forth.
- A verse that a version does not have goes to the nearest one.
- Closing a page leaves the others where they are.
- Notes being written are saved before a page changes.
- Tested in Chrome and in Safari's engine, and on a real iPad for step 3.

## Not in this plan

Links to outside apps, more than three pages, saved layouts.
