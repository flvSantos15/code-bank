#!/bin/bash

set -e

if [ ! -f ".env" ] && [ -f ".env.example" ]; then
    cp .env.example .env
fi

npm ci

exec npm run dev -- --hostname 0.0.0.0
