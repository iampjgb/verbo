# Note editor: what is done on the branch `note-editor`

For any Claude that carries on with the trial. This branch also holds `study-pages`. Nothing here is in `next` yet: it needs pictures and the owner's yes first.

## Done, so please don't build these again

- Links that appear by themselves, their cards and menus, Which John? (`auto.ts`, `Cards.tsx`)
- Voice notes (`Add.tsx`), and the Emoji tile in Add to note
- The note page with v3's tools, line spacing and paper, ⋯ menu (`tools.tsx`, `NotePage.tsx`)
- Tidy (`Tidy.tsx`), Check spelling (`Spell.tsx`)
- Add a link, with maps, notes and books and their drawers (`Link.tsx`, `Chips.tsx`, `shelf.ts`)
- **Templates: the drawer with pins, New template, Duplicate, Edit, the builder with Add part and the grip, Manage templates with defaults, hiding, Import and Share mine, Save as template, and the chosen template in a new note** (`Templates.tsx`, `tpledit.ts`, `parts.tsx`). The pages are the menu's addresses `#menu/templates` and `#menu/template`: from the Journal call `menu('templates')`.
- A devotion's Change verse and Add a verse (`Verse.tsx`). `VerseSheet` can serve New devotion too.

## Not done

- Add a link has no Commentary group and no topics of the Dictionary of Bible Themes, because the trial's Search has neither yet.
- The Journal page around the note: calendar, grouping, filters, covers and list, New menu, swipe to delete, favorites.

## Checks

`next/tests/addlink.py`, `templates.py`, `voice.py`, `tidy.py`, `spelling.py`, `autolinks.py`; `note_look.py` measures the page and its drawers beside v3 (`LOOK=eink,dark,paper,tablet,side,large`).
