# Finding handwriting in Search

**Status:** plan only. Nothing is built. Order: 3 of 3, the hardest one.

## What it does

You search for a word that you wrote by hand, and Search finds the note or the margin.

## What we have now

- Handwriting is saved as strokes, both in notes (`figure.nink`) and in Margin Bible (`ink` in each `mb/` record).
- Search reads typed text only. It cannot read strokes.

## The problem

The app has to read handwriting on the device, without internet, because notes never leave it. Browsers do not offer this on iPhone. Three ways were compared:

| Way | For | Against |
|---|---|---|
| A reading model in the app | Private, works offline | Large download, uneven results, slow on older devices |
| An online service | Best results | Sends your notes away. Not acceptable |
| **You add a few words** | Always right, small, private | You type them yourself |

## Main decision

**Start with words you add yourself.** Then test a reading model, and build it only if it reads your real handwriting well enough.

## Steps

1. **Words for a drawing or handwriting.** Tap a piece of handwriting, then "Add words for Search". Search finds it and shows a small picture of the writing. One version.
2. **Apple Pencil's own typing.** On an iPad, Scribble turns writing into typed text. Explain it in Help. No code.
3. **A test, not a feature.** Try a reading model outside the app on about 50 lines written by Zee, in English and Tagalog. Go on only if it reads at least 85 of 100 words, takes under 2 seconds a line on an iPhone, and adds under 15 MB.
4. **Only if step 3 passes:** read handwriting quietly after you stop writing. The words are marked as a guess, and the strokes are never changed.

## Done when (step 1)

- Added words are found in Search and in Journal, and are saved in backups.
- Erasing the handwriting removes its words.
- Nothing is sent anywhere.

## Not in this plan

Turning handwriting into typed text in the note.
