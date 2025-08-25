#!/bin/bash

# Database seeding script for the enterprise application

# Exit immediately if a command exits with a non-zero status
set -e

# Seed the database using Knex.js
echo "Seeding the database..."
npx knex seed:run --env production

# Done
echo "Database seeding completed successfully."