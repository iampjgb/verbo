# Verbo test samples from CCEL (ccel.org)

Status (Dec 18, 2026): all 16 files downloaded from CCEL's own download links
(https://www.ccel.org/ccel/<letter>/<author>/<id>/cache/<id>.<ext>). No sign-in was used.
Each file was checked: every EPUB is a valid zip with mimetype application/epub+zip,
and every PDF is a complete PDF (pdfinfo reads it, %EOF marker present). None is an HTML error page.
All are public-domain works.

Files are saved as epub/<id>.epub and pdf/<id>.pdf to match the table.

| # | id | Title | Author | Formats on CCEL | CCEL page | What it tests in Verbo |
|---|----|-------|--------|-----------------|-----------|------------------------|
| 1 | kjv | King James Version of the Holy Bible | (Bible) | PDF only | https://ccel.org/ccel/bible/kjv.html | Full Bible translation. Book/chapter/verse parsing, navigation across 66 books. Large file. |
| 2 | mhc5 | Matthew Henry's Commentary, Vol. V (Matthew to John) | Matthew Henry | EPUB, PDF | https://ccel.org/ccel/henry/mhc5 | Verse-keyed commentary. Linking notes to verses and ranges. Large file. |
| 3 | morneve | Morning and Evening: Daily Readings | C. H. Spurgeon | EPUB, PDF | https://ccel.org/ccel/spurgeon/morneve | Devotional keyed by date (two readings a day). Daily-reading view, scripture refs inside text. |
| 4 | creeds3 | Creeds of Christendom, Vol. III: Evangelical Protestant Creeds | Philip Schaff | EPUB, PDF | https://ccel.org/ccel/schaff/creeds3 | Confessions and catechisms (question/answer). Latin and German beside English, parallel layout, page images. |
| 5 | olneyhymns | Olney Hymns | John Newton, William Cowper | EPUB, PDF | https://www.ccel.org/ccel/newton/olneyhymns | Hymnal. Stanza and line breaks, hymn numbering, scripture headings. |
| 6 | sermons01 | Spurgeon's Sermons, Vol. 01 (1855) | C. H. Spurgeon | EPUB, PDF | https://ccel.org/ccel/spurgeon/sermons01 | Sermon collection. Each sermon opens with a text verse. Long-form reading. |
| 7 | hcc1 | History of the Christian Church, Vol. I: Apostolic Christianity | Philip Schaff | EPUB, PDF | https://ccel.org/ccel/schaff/hcc1 | Church history. Heavy footnotes, Greek and Latin, long chapters. Large file. |
| 8 | ebd2 | Easton's Bible Dictionary | M. G. Easton | PDF only | https://www.ccel.org/ccel/easton/ebd2 | A to Z reference. Headword lookup, cross-references, scripture refs. |
| 9 | practice | The Practice of the Presence of God | Brother Lawrence | EPUB, PDF | https://www.ccel.org/ccel/lawrence/practice | Short classic. Smallest file, quick smoke test. |

Totals: 7 EPUBs and 9 PDFs, about 132 MB in all.

## Downloaded files

| id | EPUB | PDF | PDF pages |
|----|------|-----|-----------|
| kjv | none on CCEL | 12.1 MB (12,688,020 bytes) | 2,786 |
| mhc5 | 3.3 MB (3,471,197 bytes) | 19.2 MB (20,147,558 bytes) | 2,184 |
| morneve | 1.5 MB (1,566,934 bytes) | 4.5 MB (4,757,810 bytes) | 786 |
| creeds3 | 2.5 MB (2,612,249 bytes) | 52.2 MB (54,736,488 bytes) | 976 |
| olneyhymns | 768 KB (785,979 bytes) | 2.3 MB (2,361,059 bytes) | 678 |
| sermons01 | 846 KB (866,154 bytes) | 3.8 MB (4,015,558 bytes) | 581 |
| hcc1 | 1.5 MB (1,592,056 bytes) | 7.0 MB (7,363,704 bytes) | 814 |
| ebd2 | none on CCEL | 15.7 MB (16,494,014 bytes) | 1,055 |
| practice | 213 KB (218,209 bytes) | 487 KB (498,807 bytes) | 39 |

The creeds3 PDF (52 MB) is the largest file, likely because of page images. It is a good stress test for upload limits.

Gaps:
- CCEL offers no EPUB for the KJV or Easton's dictionary, only PDF.
- Calvin's Commentary on Romans (Greek and Hebrew indexes) was considered, but its main page with download links was not confirmed, so it is left out.
