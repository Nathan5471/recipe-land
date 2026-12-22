#!/bin/sh

echo "Waiting for postgres..."
until nc -z postgres 5432; do
  sleep 1
done
echo "Postgres is ready"

echo "Running migrations..."
pnpm drizzle-kit migrate
echo "Migrations complete"

echo "Starting server..."
node dist/index.mjs