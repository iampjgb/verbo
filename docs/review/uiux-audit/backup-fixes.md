# Backup and offline fixes: before and after

Pull request #91 into `v3` (branch `audit-backup`). Not merged and not published.

Before is `v3` at `a3d288b`. After is the branch. Two phones were simulated: phone A makes a backup, phone B has its own notes, highlights, bookmark, text size and place, then restores it.

| Item | Before | After |
|---|---|---|
| 1. Phone B's own highlights and bookmark | Gone, replaced by phone A's | Kept, and phone A's added |
| 1. Phone B's text size and place | Replaced by phone A's | Kept |
| 1. A new phone restoring phone A's backup | Gets phone A's text size and place | Same |
| 2. Newer copy of a note in the backup | Ignored | Kept |
| 3. Offline page after saving the whole Bible and reopening offline | "0 of 66 books", Save | Saved |
| 4. Backup with 5 short notes | 3.9 MB, "5 notes, 2 books" | 2 KB, "5 notes" |
| 4. Backup with an imported book | 7.4 MB | 3.4 MB |
| 5. Question when restoring 2 new notes | "Restore 5 notes and your settings" | "Add 2 new notes from this backup, with any highlights, bookmarks and settings this phone doesn't have?" |
| 5. Same file again | "Restore 5 notes" | "The notes in this backup are already on this phone" |
| 6. Restore fails while saving | No message | "Restoring stopped partway. Nothing on this phone was removed." |
| 6. A file that isn't a backup | "This is not a Verbo backup file" | Same |

![](img/backup-fixes/k01-restore-highlights.png)
![](img/backup-fixes/k02-saved-count.png)
![](img/backup-fixes/k04-backup-toast.png)

The earlier checks from #88, #89 and the notes checks give the same results, except the smaller backups. A crawl of the 42 main screens on two phone sizes found no page errors.

## Only a real phone can check

- Saving and picking the backup file in the installed app on iPhone and Android.
