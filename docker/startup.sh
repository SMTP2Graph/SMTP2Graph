#!/bin/sh

WORKDIR=`pwd`
CFGFILE="$WORKDIR/config.yml"

usage() { echo "Usage: $0 --config=/path/to/config.yml"; }

while [[ $# -gt 0 ]]; do
  case "$1" in
    --config)   CFGFILE="${2:?--config needs a value}"; shift 2 ;;
    --config=*) CFGFILE="${1#*=}"; shift ;;
    *)               echo "Unknown argument: $1" >&2; usage >&2; exit 1 ;;
  esac
done

if [ ! -f "$CFGFILE" ]; then
    echo "The file '$CFGFILE' does not exist. Did you mount $WORKDIR and put a config file in there?" >&2
    exit 1
fi

# Run SMTP2Graph
exec node /bin/smtp2graph.js --receive.port=587 --config=$CFGFILE
