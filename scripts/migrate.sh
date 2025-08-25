#!/bin/bash

# Database migration script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Run migrations using Knex.js
echo "Running database migrations..."
npx knex migrate:latest --env production

# Done
echo "Database migrations completed successfully."