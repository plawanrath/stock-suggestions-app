#!/bin/bash

# Source .env to get credentials
set -a
source .env
set +a

echo "Verifying Reddit API credentials..."

# 1. Get Access Token
RESPONSE=$(curl -s -X POST https://www.reddit.com/api/v1/access_token \
  -u "$REDDIT_CLIENT_ID:$REDDIT_CLIENT_SECRET" \
  -d "grant_type=password&username=$REDDIT_USERNAME&password=$REDDIT_PASSWORD" \
  -A "stock-suggestions-app/1.0.0")

ACCESS_TOKEN=$(echo $RESPONSE | grep -o '"access_token": "[^"]*' | cut -d'"' -f4)

if [ -z "$ACCESS_TOKEN" ]; then
  echo "Error: Failed to get access token."
  echo "Response: $RESPONSE"
  exit 1
fi

echo "Successfully obtained access token."

# 2. Fetch Top Posts from r/wallstreetbets
echo "Fetching top posts from r/wallstreetbets..."
DATA=$(curl -s -H "Authorization: bearer $ACCESS_TOKEN" \
  -H "User-Agent: stock-suggestions-app/1.0.0" \
  "https://oauth.reddit.com/r/wallstreetbets/top?t=day&limit=2")

# Check if we got valid JSON with data
if echo "$DATA" | grep -q '"kind": "Listing"'; then
  echo "Successfully fetched data!"
  echo "Sample Post Titles:"
  echo "$DATA" | grep -o '"title": "[^"]*' | cut -d'"' -f4 | head -n 2
else
  echo "Error: Failed to fetch data."
  echo "Response: $DATA"
  exit 1
fi
