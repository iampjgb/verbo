'use strict';
// The build template must not revive bugs fixed in the published worker.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const shipped=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const template=fs.readFileSync(path.join(root,'tools/static/sw.js'),'utf8');
const normalized=shipped.replace(/^const VERSION = ".*";$/m,'const VERSION = "__VERSION__";').replace(/^const SHELL_FILES = .*;$/m,'const SHELL_FILES = __SHELL__;');
assert.equal(normalized,template,'worker template and shipped worker must match outside build placeholders');
console.log('Worker template matches shipped service worker');
