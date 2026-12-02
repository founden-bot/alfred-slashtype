#!/bin/sh
# Where this workflow's Slashtype key lives, stated once for every script of it. The key that connecting saved (in
# this workflow's data folder, which only you can read) comes first; a key pasted in the workflow's configuration is
# the fallback. The key never appears on a command line: it is read here and handed to curl on its standard input.
#   key.sh          prints curl's Authorization header for the key, for `curl -K -`; exits 1 when there is none
#   key.sh path     prints where connecting saves the key (the folder is made, readable only by you)
#   key.sh forget   forgets the saved key (it was turned off), so a pasted key or connecting again takes over
dir="${alfred_workflow_data:-$HOME/Library/Application Support/Alfred/Workflow Data/co.founden.slashtype}"
file="$dir/key"
case "${1:-}" in
  path) umask 077; mkdir -p "$dir" && printf '%s' "$file"; exit $? ;;
  forget) rm -f "$file"; exit 0 ;;
esac
key=""
[ -r "$file" ] && key=$(cat "$file")
[ -n "$key" ] || key=$(printf '%s' "${slashtype_key:-}" | tr -d '[:space:]')
[ -n "$key" ] || exit 1
printf 'header = "Authorization: Bearer %s"\n' "$key"
