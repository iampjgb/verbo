# Verse times for Listen

Measures when each verse starts in the three recordings of the Berean Standard Bible (Hays, Souer, Gilbert) and writes
`data/audio/{h|s|g}{book}.json`: for each chapter, the start of every verse in tenths of a second.

Needs `ffmpeg`, `curl` and `pip install pocketsphinx g2p_en numpy`. Run in an empty work folder, with `VERBO` set to the repository:

1. `run.py H` (then `S`, `G`): finds where verse 1 starts, then fits the words of the chapter to the sound, piece by piece. It can be stopped and started again. A file named `PAUSE` in the folder makes it wait.
2. `cross.py`: compares the readers with each other, verse by verse, and lists the chapters that failed or disagree in `todo_H`, `todo_S`, `todo_G`.
3. `repair.py H $(cat todo_H)`: tries those again, more slowly. Selah and the note at the end of Habakkuk 3 are not read aloud.
4. Some recordings leave verses out. `part.py > part.log` shows where a chapter stops fitting and where the later verses are; `gap.py` (slow) or `join.py` (quick) then steps over the hole.
5. `make.py $VERBO/data/audio`: writes the files. Phones keep a data file for good, so changed times need new file names (see `tools/ci/datalock.py`).

Three of Gilbert's files hold other chapters (Judges 17, 2 Chronicles 16, Luke 14). The app plays Hays there (`AU_WRONG`).
