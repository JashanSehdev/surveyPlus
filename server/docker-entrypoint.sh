#!/bin/sh
set -e

npm run migration:run

echo "Running seeders..."

npm run seed

echo "Starting NestJS..."

exec node dist/main.js