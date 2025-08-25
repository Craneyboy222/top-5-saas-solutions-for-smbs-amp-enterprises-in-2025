#!/bin/bash

# Test script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Run tests using Jest
echo "Running tests using Jest..."
npm run test

# Done
echo "Tests completed successfully."