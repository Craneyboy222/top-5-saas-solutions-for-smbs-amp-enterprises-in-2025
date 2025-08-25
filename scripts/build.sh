#!/bin/bash

# Build script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Build the frontend using React
echo "Building the frontend using React..."
npm run build

# Done
echo "Build completed successfully."