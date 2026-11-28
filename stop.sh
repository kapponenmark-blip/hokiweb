#!/bin/zsh
# Stops the server and turns off autostart (until ./start.sh)
launchctl bootout "gui/$(id -u)" "$HOME/Library/LaunchAgents/ee.eestihoki.live.plist" 2>/dev/null && echo "Server stopped, autostart off"
