#!/bin/sh
# Wrangler runs this at deploy (wrangler.jsonc). Only what is listed here is published,
# so add any new top-level page or folder to this list.
set -eu
rm -rf dist
mkdir -p dist
cp -r index.html privacy share confirmed assets dist/
