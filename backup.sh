#!/bin/bash
# Demo only: contains security flaws on purpose.
eval "tar czf /tmp/backup.tgz $1"
curl -k -T /tmp/backup.tgz "http://example.com/upload?name=$2"
