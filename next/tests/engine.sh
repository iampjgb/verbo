#!/bin/bash
# Install the requested Playwright engine. The runner's apt mirrors occasionally stall.
# Retry setup, not the tests. Match only actual apt processes, never this shell or sudo.
case "${1:-}" in chromium|webkit) ;; *) echo "Usage: $0 chromium|webkit" >&2; exit 2 ;; esac
for i in 1 2 3; do
  if timeout -k 15 360 python3 -m playwright install --with-deps "$1"; then
    exit 0
  fi
  echo "Playwright setup attempt $i failed" >&2
  if [ "$i" = 3 ]; then break; fi
  sudo pkill -TERM -x apt-get || true
  sudo pkill -TERM -f '^/usr/lib/apt/methods/' || true
  sleep 3
  sudo pkill -KILL -x apt-get || true
  sudo pkill -KILL -f '^/usr/lib/apt/methods/' || true
  timeout -k 10 60 sudo dpkg --configure -a || true
done
exit 1
