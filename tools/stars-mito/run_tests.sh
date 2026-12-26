#!/bin/bash

# Build the project to ensure up-to-date dist/ for preview server
echo "Building project..."
pnpm run build

echo "Starting preview server..."
pnpm run preview &
PREVIEW_PID=$!
echo "Preview server started with PID $PREVIEW_PID"

# Wait for port to be available
timeout 15 bash -c 'until printf "" 2>>/dev/null >>/dev/tcp/localhost/4173; do sleep 1; done'
echo "Server is up."

echo "Running verify_new_mechanics.py"
python3 verify_new_mechanics.py

echo "Killing preview server"
kill $PREVIEW_PID
