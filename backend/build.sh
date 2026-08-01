#!/usr/bin/env bash
# Exit on error
set -o errexit

echo "Installing backend dependencies..."
pip install -r requirements.txt

echo "Running database migrations..."
alembic upgrade head || python -m app.database.seed

echo "Build process complete!"
