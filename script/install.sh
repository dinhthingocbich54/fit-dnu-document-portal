#!/bin/sh
set -eu
exec node "${0%/*}/portal.mjs" install
