#!/bin/zsh
launchctl kickstart -k "gui/$(id -u)/ee.eestihoki.live" && echo "Server restarted"
