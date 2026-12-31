// Takes the meals, recipes and food facts out of the live app, so both stay the same. Run after a change in app.js:  node next/src/things/food.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const s = readFileSync(new URL('../../../app.js', import.meta.url), 'utf8')
const a = s.indexOf('\nconst FD_RC = {'), z = s.indexOf('\n// ---- Bible trivia', a); if (a < 0 || z < a) throw new Error('the food lists were not found')
const { FD_RC, FD_ML, FD_GR, FD_KN } = Function(`${s.slice(a, z)}\nreturn { FD_RC, FD_ML, FD_GR, FD_KN }`)()
writeFileSync(new URL('./food.json', import.meta.url), JSON.stringify({ meals: FD_ML, recipes: FD_RC, groups: FD_GR.map(g => [g[0], g[1].split('|')]), facts: FD_KN }) + '\n')
console.log(FD_ML.length, 'meals,', Object.keys(FD_RC).length, 'recipes,', FD_GR.length, 'groups,', FD_KN.length, 'facts')
