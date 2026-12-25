#!/bin/sh
# Bundles the viewer and copies everything into data/ark. Run in tools/ark after build, bake, pack, opt, life and place.
# Phones keep a data file for good: give any file that changed a new number here, in akOpen and in OFFX (index.html).
set -e; D=../../data/ark; mkdir -p $D/tex
npx esbuild src/main.js --bundle --minify --format=esm --loader:.css=text --legal-comments=inline --target=safari16.4 --alias:meshoptimizer/reference=./node_modules/meshoptimizer/meshopt_decoder_reference.js --banner:js="/* Verbo 3D ark viewer, built from tools/ark. Includes three.js 0.187.0 and meshoptimizer 1.3.0, both MIT, see licences.txt. */" --outfile=$D/ark5.js
cp tex/*.webp $D/tex/; for s in box ship; do gzip -9 -n -c out/$s.glb > $D/${s}1.gz; cp out/$s-ground.webp $D/${s}1-ground.webp; done
for f in life folk marks; do gzip -9 -n -c out/$f.glb > $D/${f}1.gz; done; for s in box ship; do gzip -9 -n -c out/$s.more.json > $D/${s}1-more.gz; done; cp out/link1.webp $D/
