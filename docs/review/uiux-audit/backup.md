# Backup, restore and offline review

Tested on `v3` at `076e83e` (after #90), simulated iPhone 14 and Pixel 7 sizes, with the offline cache turned on. Two separate phones were simulated to test moving notes from one to the other.

**Scores:** backup and restore 5.5 out of 10. Offline 7.5 out of 10.

## Fix first

1. **Restore replaces that phone's own Bible highlights, bookmarks, text size and reading place (P1).** The question before restoring says "Items already on this phone stay." Notes do stay, but everything in the reading settings is swapped for the backup's copy. In the test, phone B's Genesis 1 highlights and bookmark were gone after restoring phone A's backup.
   ![](img/backup/r01-restore-highlights.png)
2. **A newer copy of a note in a backup is ignored (P2).** If the phone already has a note with the same id, the phone's version is kept even when the backup's is newer. Moving notes back and forth between two phones loses the later edits.
3. **The Offline page forgets what is saved after the app restarts (P2).** After "Save" for the Berean Standard Bible, all 66 books are on the phone and open offline. After closing and reopening, the page says "3 of 66 books" with a Save button. Tapping Save while offline says only 3 are saved.
   ![](img/backup/r02-saved-count.png)
4. **Every backup carries the two built-in books (P3).** Pilgrim's Progress and Confessions come with the app, yet each backup holds them again. A backup with five short notes is 4 MB, and the message says "5 notes, 2 books".
5. **The restore question counts every note in the file (P3).** Restoring the same file twice says "Restore 5 notes" both times, though nothing new is added the second time.
6. **One message for every restore failure (P3).** A full phone or another error during restore also says "This is not a Verbo backup file".

## Works well

- Backup and restore are easy to find: Menu, Offline and backup, or search "backup".
- The backup holds notes, note photos and files, imported books, highlights in books, and reading settings. After #88 a restored book opens and its text is cleaned.
- Wrong files (a text file, another app's JSON, a cut-off backup) are refused with a clear message and change nothing.
- Offline after install: Home, John 3, the starter chapters, Search, the Study drawer, the lexicon and the map all open. Search says how many books it searched offline.
- A chapter that isn't saved explains itself and offers "Save the whole Bible".
  ![](img/backup/o04-obadiah.png)
- Saving the whole Berean Standard Bible took about a second on a fast connection and about 4 MB. Saving while offline says how many books are saved and asks to connect.

## Only a real phone can check

- Saving the backup file from the installed app on iPhone. Installed web apps on iOS handle downloads differently from Safari.
- Picking the backup file to restore on Android and iPhone.
- Whether the phone keeps the saved Bible when storage runs low.

## Suggested fixes

1. Restore the reading settings by merging: keep the phone's highlights and bookmarks and add the backup's. Keep the phone's text size and place unless the phone has none.
2. When the same note is in both, keep the copy edited last.
3. Rebuild the Offline page's saved count from the offline cache at start.
4. Leave the built-in books out of backups.
5. Count only the notes that are new in the restore question, and name the other items.
6. Tell "not a backup file" apart from "couldn't finish restoring".
