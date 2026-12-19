# Media review: photos, video, voice notes, files and Listen

Tested on `v3` at `076e83e`, simulated iPhone 14, with a fake microphone and camera. One verse note on John 3:16 got a 9.3 MB photo, a video, a PDF, a 105 MB file and a voice note.

**Score:** 7 out of 10.

## Fix first

1. **Leaving a note while recording keeps the microphone on (P1).** Pressing Done during a voice recording closes the note without a word, drops the recording, and leaves the microphone running. On a phone the microphone light would stay on until the app is closed.
2. **A photo or video removed from a note stays on the phone (P3).** Removing it and saving the note keeps the file in storage, also after a restart. Files are only cleaned up when the whole note is deleted, so storage fills up over time.
3. **"Once the Library can hold them" (P3).** The Study drawer's Media tab ends with "Maps, images, audio and video in your Library will show here once the Library can hold them." This is a note about the app's future, not something a person can act on.

## Works well

- Photos are made smaller: 9.3 MB at 4000 × 3000 became 1.6 MB at 2048 px, and still look sharp in the note.
- Video plays in the note with its own controls. PDFs and other files show as a card that opens them.
- A file over 100 MB is refused with a clear message, and the attach sheet says how much space Verbo uses.
- The voice recorder shows a timer, the 10-minute limit, Cancel and "Stop and add". The recording plays back in the note.
- Removing a photo offers Undo.
- The Study drawer's Media tab lists every photo, video, voice note and file in your notes on that verse, and opens the note.
  ![](img/media/m03-study-media.png)

## Only a real phone can check

- Listen (read aloud): the test browser has no voices, so the speed buttons and highlighting were seen but no speech.
- Recording on iPhone, which saves `audio/mp4`.
- iPhone HEIC photos and taking a photo with the camera.

## Suggested fixes

1. When a note closes during a recording, stop the microphone and either add what was recorded or ask first.
2. When a note is saved, delete stored files that no note (or note in the bin) uses any more.
3. Hide the Library part of the Media tab until the Library can hold media, or say what the person can do now.
