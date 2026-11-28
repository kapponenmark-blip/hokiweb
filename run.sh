#!/bin/zsh
# Starts the server. Used by the macOS LaunchAgent; can also be run by hand.
cd "${0:A:h}"
set -a; source ./settings.env; set +a
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8
# caffeinate: keep the Mac awake (on charger) while the server runs
exec /usr/bin/caffeinate -is /usr/bin/ruby server/server.rb
