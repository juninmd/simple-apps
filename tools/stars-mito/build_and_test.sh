#!/bin/bash
pnpm run build
pnpm run preview &
PREVIEW_PID=$!
sleep 10
python3 verify_new_mechanics.py
kill $PREVIEW_PID
