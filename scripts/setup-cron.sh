#!/bin/bash

# Get absolute path to project
PROJECT_DIR=$(pwd)
NODE_PATH=$(which node)
NPM_PATH=$(which npm)

# Create plist file
cat << EOF > com.stocksuggestions.worker.plist
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.stocksuggestions.worker</string>
    <key>ProgramArguments</key>
    <array>
        <string>$NPM_PATH</string>
        <string>run</string>
        <string>worker</string>
    </array>
    <key>WorkingDirectory</key>
    <string>$PROJECT_DIR</string>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key>
        <integer>9</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>
    <key>StandardOutPath</key>
    <string>$PROJECT_DIR/worker.log</string>
    <key>StandardErrorPath</key>
    <string>$PROJECT_DIR/worker.error.log</string>
</dict>
</plist>
EOF

echo "Created com.stocksuggestions.worker.plist"
echo "To install the background job, run:"
echo "cp com.stocksuggestions.worker.plist ~/Library/LaunchAgents/"
echo "launchctl load ~/Library/LaunchAgents/com.stocksuggestions.worker.plist"
