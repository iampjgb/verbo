// What each tapped part is, and whether Genesis mentions it. Verses: Berean Standard Bible (public domain).
export { GEN as VS } from './genesis.js'
const SHAPE = { box: 'The shape. This model is a plain box.', ship: 'The shape. This model has a curved ship hull.' }
export const PARTS = {
  hull: s => ({ t: 'Hull', v: ['6:14', '6:15'], d: 'With an 18-inch cubit, that is about 137 by 23 by 14 meters (450 by 75 by 45 feet). The word gopher is used only here in the Bible, and no one is sure which tree it was.', n: SHAPE[s] }),
  hullin: () => ({ t: 'Pitch on the walls', v: ['6:14'], d: 'The dark coating is the pitch, on the inside of the walls as well as the outside.', n: 'The ribs and the way the boards are joined.' }),
  roof: () => ({ t: 'Roof', v: ['6:16', '8:13'], d: 'The Hebrew word is hard to translate. Some Bibles read it as a roof, others as a window. Genesis 8:13 uses another word for the covering that Noah removed after the flood.', n: 'The low slope and the roof boards.' }),
  opening: () => ({ t: 'Opening under the roof', v: ['6:16'], d: 'This model reads “a cubit from the top” as a gap one cubit high (46 cm) all the way round. The Hebrew is hard to translate, so other readings are possible.', n: 'The posts that hold up the roof.' }),
  door: () => ({ t: 'Door', v: ['6:16', '7:16'], d: 'One door, in the side. Genesis says the LORD shut Noah in, not that Noah closed the door.', n: 'Its size, which side it was on and which deck it opened to.' }),
  window: () => ({ t: 'Window', v: ['8:6', '8:7', '8:9'], d: 'Noah opened it forty days after the mountaintops appeared. He sent out a raven once and a dove three times. The Hebrew word is not the one in 6:16.', n: 'Its size and where it was.' }),
  decks: () => ({ t: 'Deck', v: ['6:16'], d: 'Three decks: lower, middle and upper.', n: 'The height of each deck. Here it is about 4 meters.' }),
  rooms: () => ({ t: 'Rooms', v: ['6:14'], d: 'The Hebrew word for rooms is literally “nests”.', n: 'How many rooms there were, and the rails and gates.' }),
  pens: () => ({ t: 'Straw and feed', v: ['6:20', '6:21'], d: 'God told Noah to take food for the animals too.', n: 'Straw, hay and how the animals were kept.' }),
  cages: () => ({ t: 'Cages', v: ['6:20', '7:3'], d: 'Birds came in seven pairs of every kind.', n: 'The cages. Genesis says birds came, not how they were kept.' }),
  stores: () => ({ t: 'Food stores', v: ['6:21', '6:22'], d: 'It had to last for more than a year. They entered in month 2 of Noah’s year 600 and came out in month 2 of the next year (7:11, 8:14).', n: 'The jars, sacks, baskets and troughs.' }),
  family: () => ({ t: 'Family room', v: ['7:13', '6:18'], d: 'Eight people were on board: Noah, Shem, Ham, Japheth and their four wives.', n: 'Where they stayed, and the furniture.' }),
  posts: () => ({ t: 'Posts and beams', v: [], d: 'Genesis doesn’t describe the frame. These posts hold up the decks.', n: 'The frame that holds up the decks.' }),
  rampin: () => ({ t: 'Ramp between decks', v: [], d: 'Genesis doesn’t say how they moved from one deck to another.', n: 'How they moved from one deck to another.' }),
  ramp: () => ({ t: 'Ramp to the door', v: [], d: 'Genesis doesn’t say how the animals reached the door.', n: 'How the animals reached the door.' }),
  lamps: () => ({ t: 'Oil lamp', v: [], d: 'Genesis doesn’t say how the inside was lit.', n: 'How it was lit inside.' }),
  scale: () => ({ t: 'People for scale', v: [], d: 'Each figure is about 1.77 meters (5 ft 10 in) tall, to show how big the ark is.', n: 'These figures. They only show the size.' }),
  ground: () => ({ t: 'Building yard', v: [], d: 'The logs, jars, stones and land are there to set the scene.', n: 'The logs, jars, stones and land around the ark.' }),
}

// animals and people
const clean = 'Leviticus 11 calls this kind clean, so this ark carries seven pairs. Some Bibles read the verse as seven animals, not seven pairs. After the flood, Noah offered some of every clean kind on the altar (8:20).', un = 'Leviticus 11 counts this kind as unclean, so this ark carries one pair.', any = 'That this animal was on board by name. Genesis names only the raven and the dove.'
const who = 'Genesis names Noah, Shem, Ham and Japheth. The four wives are not named.'
const add = (k, t, v, d, n = any) => PARTS['a:' + k] = () => ({ t, v, d, n })
add('sheep', 'Sheep', ['7:2'], clean); add('goat', 'Goats', ['7:2'], clean); add('ox', 'Oxen', ['7:2'], clean); add('stag', 'Deer', ['7:2'], clean.replace('Leviticus 11 calls', 'Deuteronomy 14 calls')); add('doe', 'Deer', ['7:2'], clean.replace('Leviticus 11 calls', 'Deuteronomy 14 calls'))
add('camel', 'Camels', ['7:2'], un); add('donkey', 'Donkeys', ['7:2'], 'A donkey doesn’t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.'); add('elephant', 'Elephants', ['7:2'], 'An elephant doesn’t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.'); add('lion', 'Lions', ['7:2'], 'Leviticus 11 counts animals that walk on paws as unclean, so this ark carries one pair.'); PARTS['a:lioness'] = PARTS['a:lion']
add('dove', 'Doves', ['7:3', '8:9', '8:11', '8:12'], 'Noah sent a dove out three times. First she found no place to rest, then she brought an olive leaf, and then she did not come back.', 'The cages, and where the birds were kept.'); add('raven', 'Ravens', ['7:3', '8:6', '8:7'], 'Noah sent out the raven first, before the dove.', 'Where the birds were kept, and how many ravens there were.')
add('noah', 'Noah', ['6:8', '6:9', '7:6'], 'He did everything precisely as God had commanded him (6:22).', 'What he looked like and wore.'); add('son', 'One of Noah’s sons', ['6:10', '7:13'], who + ' Noah was over 500 years old when he became their father (5:32).', 'What they looked like and wore.'); for (const k of ['wife', 'wife2']) add(k, 'One of the wives', ['6:18', '7:13'], who, 'What they looked like and wore.')

// the eight, one by one
const no1 = 'What he looked like and wore, and which figure here is which.', no2 = 'Her name, what she looked like and wore, and which figure here is which.'
add('shem', 'Shem', ['6:10', '7:13'], 'A son of Noah. Abraham came from his family line (11:10–26).', no1); add('ham', 'Ham', ['6:10', '7:13'], 'A son of Noah, and the father of Canaan (9:18).', no1); add('japheth', 'Japheth', ['6:10', '7:13'], 'A son of Noah. Genesis 10:2–5 lists the peoples who came from him.', no1)
add('nwife', 'Noah’s wife', ['6:18', '7:13'], 'Genesis doesn’t give her name.', no2); for (const [k, t] of [['swife', 'Shem’s wife'], ['hwife', 'Ham’s wife'], ['jwife', 'Japheth’s wife']]) add(k, t, ['6:18', '7:13'], 'Genesis doesn’t give her name. It says Noah’s three sons had three wives on the ark (7:13).', no2)
add('folk', 'People before the flood', ['6:5', '6:11', '6:12'], 'Genesis says their thoughts were evil all the time, and that they filled the earth with violence.', 'Which acts they did, what they looked like and wore, and where they lived.')
PARTS['a:town'] = () => ({ t: 'Houses', v: [], d: 'Genesis doesn’t describe where these people lived.', n: 'The houses, the jars and the land.' })
