# The 3D ark

Everything here is made by these scripts. No outside models, photos or textures are used.

1. `python3 tex.py` draws the wood, straw, ground and sky textures (numpy, Pillow).
2. `python3 build.py box` and `python3 build.py ship` make the two hulls and the inside, in metres, from cubits of 18 inches: 300 by 50 by 30 (Genesis 6:15).
3. `python3 bake.py box 160` lights every corner with Blender (pip `bpy`, used only for light) and `python3 pack.py box` writes the model. Same for ship.
4. `python3 life.py` sculpts the animals and people (pip `scikit-image`, `scipy`) and `python3 lifepack.py` (add `marks` for the statues, `folk` for the village people that `folk.py` makes) with `node lifeopt.mjs` packs them. `python3 rooms.py box` lists the rooms and `python3 place.py box` stands everyone in place. Same for ship.
5. `python3 gentext.py ../../data/bsb/0.json src/genesis.js` copies the verses for the story.
6. `npm install`, then `node opt.mjs box ship` makes the small files, and `sh bundle.sh` puts all of it in `data/ark`.

`src/parts.js` holds the text for each tapped part. Keep the line between what Genesis says and what it doesn't.
`src/ark-story.js` holds the 26 stops from Genesis 6:5 to 9:17 and draws the sea, rain, mountains, altar and rainbow. `src/ark-town.js` draws the village of Genesis 6:5 and 6:11. `src/ark-life.js` draws animals and people, `src/ark-marks.js` the landmarks, `src/ark-plan.js` the deck map and `src/ark-sound.js` makes the sounds.
`src/ark-view.js` draws and walks, `src/ark-ui.js` holds the buttons and the drawer.
Make `out` and `tex` first (`mkdir out tex`); they, and `node_modules`, are not kept in the repository.
`python3 filmvoice.py HAYS SOUER` (pip `pocketsphinx`, and `ffmpeg`) makes the voice of the flood film from the two BSB recordings of Genesis 7 and writes `src/film-times.js`.
