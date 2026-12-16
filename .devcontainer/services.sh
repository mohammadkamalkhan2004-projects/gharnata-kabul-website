#!/usr/bin/env bash
# Starts PostgreSQL and the Mailpit email inbox if they are not already running.
sudo service postgresql start >/dev/null
for _ in $(seq 1 30); do pg_isready -h 127.0.0.1 -q && break; sleep 1; done
if command -v mailpit >/dev/null && ! pgrep -x mailpit >/dev/null; then
  setsid nohup mailpit >"$HOME/.mailpit.log" 2>&1 < /dev/null &
fi
exit 0
