#!/bin/bash

# Source .env
set -a
source .env
set +a

if [ -z "$GEMINI_API_KEY" ]; then
  echo "Error: GEMINI_API_KEY is not set."
  exit 1
fi

echo "Using API Key: ${GEMINI_API_KEY:0:5}..."

echo "Listing models..."
curl -s "https://generativelanguage.googleapis.com/v1beta/models?key=$GEMINI_API_KEY"
