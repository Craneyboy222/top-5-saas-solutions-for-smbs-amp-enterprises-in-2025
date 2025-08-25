#!/bin/bash

# Deployment script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Pull latest changes from the repository
echo "Pulling latest changes from the repository..."
git pull origin main

# Install project dependencies
echo "Installing project dependencies..."
npm install

# Build the project
echo "Building the project..."
./scripts/build.sh

# Restart the application using PM2
echo "Restarting the application using PM2..."
pm2 restart app

# Done
echo "Deployment completed successfully."