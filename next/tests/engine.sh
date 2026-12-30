#!/bin/bash
# Installs the browser a check runs in: engine.sh chromium|webkit. GitHub's package server hangs now and then, so a try is
# stopped after 4 minutes, what it left running is ended, and it is tried again, three times at most.
for i in 1 2 3; do
  timeout -k 10 240 python3 -m playwright install --with-deps "$1" && exit 0
  sudo pkill -9 -x apt-get; sudo pkill -9 -f /usr/lib/apt/methods; sleep 3; sudo dpkg --configure -a
done
exit 1
