// What each tapped part is, and whether Genesis mentions it. Verses: Berean Standard Bible (public domain).
export const VS = {
  '6:14': 'Make for yourself an ark of gopher wood; make rooms in the ark and coat it with pitch inside and out.',
  '6:15': 'And this is how you are to build it: The ark is to be 300 cubits long, 50 cubits wide, and 30 cubits high.',
  '6:16': 'You are to make a roof for the ark, finish its walls a cubit from the top, place a door in the side of the ark, and build lower, middle, and upper decks.',
  '6:20': 'Two of every kind of bird and animal and crawling creature will come to you to be kept alive.',
  '6:21': 'You are also to take for yourself every kind of food that is eaten and gather it as food for yourselves and for the animals.”',
  '7:13': 'On that very day Noah entered the ark, along with his sons Shem, Ham, and Japheth, and his wife, and the three wives of his sons—',
  '7:16': 'And they entered, the male and female of every living thing, as God had commanded Noah. Then the LORD shut him in.',
  '8:6': 'After forty days Noah opened the window he had made in the ark',
}
const SHAPE = { box: 'The shape. This model is a plain box.', ship: 'The shape. This model has a curved ship hull.' }
export const PARTS = {
  hull: s => ({ t: 'Hull', v: ['6:15'], d: 'With an 18-inch cubit, that is about 137 by 23 by 14 meters (450 by 75 by 45 feet).', n: SHAPE[s] }),
  hullin: () => ({ t: 'Pitch on the walls', v: ['6:14'], d: 'The dark coating is the pitch, on the inside of the walls as well as the outside.', n: 'The ribs and the way the boards are joined.' }),
  roof: () => ({ t: 'Roof', v: ['6:16'], d: 'The Hebrew word here is used only in this verse. Some Bibles read it as a roof, others as a window.', n: 'The low slope and the roof boards.' }),
  opening: () => ({ t: 'Opening under the roof', v: ['6:16'], d: 'This model reads “a cubit from the top” as a gap one cubit high (46 cm) all the way round. The Hebrew is hard to translate, so other readings are possible.', n: 'The posts that hold up the roof.' }),
  door: () => ({ t: 'Door', v: ['6:16', '7:16'], d: 'One door, in the side.', n: 'Its size, which side it was on and which deck it opened to.' }),
  window: () => ({ t: 'Window', v: ['8:6'], d: 'Noah sent out a raven and then a dove from the ark.', n: 'Its size and where it was.' }),
  decks: () => ({ t: 'Deck', v: ['6:16'], d: 'Three decks: lower, middle and upper.', n: 'The height of each deck. Here it is about 4 meters.' }),
  rooms: () => ({ t: 'Rooms', v: ['6:14'], d: 'The Hebrew word for rooms is literally “nests”.', n: 'How many rooms there were, and the rails and gates.' }),
  pens: () => ({ t: 'Straw and feed', v: ['6:20'], d: '', n: 'Straw, hay and how the animals were kept.' }),
  cages: () => ({ t: 'Cages', v: ['6:20'], d: '', n: 'The cages. Genesis says birds came, not how they were kept.' }),
  stores: () => ({ t: 'Food stores', v: ['6:21'], d: '', n: 'The jars, sacks, baskets and troughs.' }),
  family: () => ({ t: 'Family room', v: ['7:13'], d: 'Eight people were on board.', n: 'Where they stayed, and the furniture.' }),
  posts: () => ({ t: 'Posts and beams', v: [], d: 'Genesis doesn’t describe the frame. These posts hold up the decks.', n: 'The frame that holds up the decks.' }),
  rampin: () => ({ t: 'Ramp between decks', v: [], d: 'Genesis doesn’t say how they moved from one deck to another.', n: 'How they moved from one deck to another.' }),
  ramp: () => ({ t: 'Ramp to the door', v: [], d: 'Genesis doesn’t say how the animals reached the door.', n: 'How the animals reached the door.' }),
  lamps: () => ({ t: 'Oil lamp', v: [], d: 'Genesis doesn’t say how the inside was lit.', n: 'How it was lit inside.' }),
  scale: () => ({ t: 'People for scale', v: [], d: 'Each figure is about 1.77 meters (5 ft 10 in) tall, to show how big the ark is.', n: 'These figures. They only show the size.' }),
  ground: () => ({ t: 'Building yard', v: [], d: 'The logs, jars, stones and land are there to set the scene.', n: 'The logs, jars, stones and land around the ark.' }),
}
