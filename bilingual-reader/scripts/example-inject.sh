#!/bin/bash

# Example script to inject custom content into bundle.html
# Usage: ./example-inject.sh content.json output.html

CONTENT_FILE=${1:-"example-content.json"}
OUTPUT_FILE=${2:-"viewer-with-content.html"}
BUNDLE_FILE="bundle.html"

if [ ! -f "$BUNDLE_FILE" ]; then
  echo "Error: bundle.html not found"
  exit 1
fi

if [ ! -f "$CONTENT_FILE" ]; then
  echo "Error: Content file $CONTENT_FILE not found"
  exit 1
fi

echo "📦 Injecting content from $CONTENT_FILE into $OUTPUT_FILE..."

# Read the content JSON
CONTENT=$(cat "$CONTENT_FILE" | jq -c .)

# Create injection script
INJECTION="<script>window.BILINGUAL_CONTENT = $CONTENT;</script>"

# Read bundle and insert injection before </body>
sed "s|</body>|$INJECTION</body>|" "$BUNDLE_FILE" > "$OUTPUT_FILE"

echo "✅ Content injected successfully!"
echo "📄 Output: $OUTPUT_FILE"
echo ""
echo "To view: open $OUTPUT_FILE"
