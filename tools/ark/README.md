# The 3D ark

Everything here is made by these scripts. No outside models, photos or textures are used.

1. `python3 tex.py` draws the wood, straw, ground and sky textures (numpy, Pillow).
2. `python3 build.py box` and `python3 build.py ship` make the two hulls and the inside, in metres, from cubits of 18 inches: 300 by 50 by 30 (Genesis 6:15).
3. `python3 bake.py box 160` lights every corner with Blender (pip `bpy`, used only for light) and `python3 pack.py box` writes the model. Same for ship.
4. `npm install`, then `node opt.mjs box ship` makes the small files, and `sh bundle.sh` puts all of it in `data/ark`.

`src/parts.js` holds the text for each tapped part. Keep the line between what Genesis says and what it doesn't.
`src/ark-view.js` draws and walks, `src/ark-ui.js` holds the buttons and the drawer.
Make `out` and `tex` first (`mkdir out tex`); they, and `node_modules`, are not kept in the repository.
