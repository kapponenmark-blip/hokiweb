#!/bin/zsh
# Turns on autostart and starts the server now
launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/ee.eestihoki.live.plist" 2>/dev/null; launchctl kickstart "gui/$(id -u)/ee.eestihoki.live" && echo "Server started: http://localhost:8080"
