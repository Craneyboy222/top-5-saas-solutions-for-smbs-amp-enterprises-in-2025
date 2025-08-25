#!/bin/bash

# Setup script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Update and install essential packages
echo "Updating and installing essential packages..."
apt-get update && apt-get install -y curl git build-essential

# Install Node.js and npm
echo "Installing Node.js and npm..."
curl -sL https://deb.nodesource.com/setup_14.x | bash -
apt-get install -y nodejs

# Install PostgreSQL
echo "Installing PostgreSQL..."
apt-get install -y postgresql postgresql-contrib

# Setup PostgreSQL database and user
echo "Setting up PostgreSQL database and user..."
sudo -u postgres psql -c "CREATE USER app_user WITH PASSWORD 'CHANGE_ME';"
sudo -u postgres psql -c "CREATE DATABASE app_db OWNER app_user;"

# Install project dependencies
echo "Installing project dependencies..."
npm install

# Done
echo "Setup completed successfully."