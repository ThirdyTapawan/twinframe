#!/bin/sh
# Installs Twinframe for Claude Code on macOS, Linux and WSL, or updates an installed copy.
#
#   sh install.sh               install or update
#   sh install.sh --uninstall   remove it
#
# It runs Claude Code's own plugin commands and changes nothing else.
set -eu

SOURCE=${TWINFRAME_SOURCE:-ThirdyTapawan/twinframe}
TESTED=2.1.358

say() { printf '%s\n' "$@"; }
fail() { printf '\n%s\n' "$*" >&2; exit 1; }

find_claude() {
  if command -v claude >/dev/null 2>&1; then command -v claude; return; fi
  for path in "$HOME/.local/bin/claude" "$HOME/.claude/local/claude" /opt/homebrew/bin/claude /usr/local/bin/claude; do
    if [ -x "$path" ]; then say "$path"; return; fi
  done
  return 1
}

# Is version $1 older than $2?
is_older() {
  awk -v a="$1" -v b="$2" 'BEGIN { split(a, x, "."); split(b, y, "."); for (i = 1; i <= 3; i++) { if (x[i] + 0 < y[i] + 0) exit 0; if (x[i] + 0 > y[i] + 0) exit 1 } exit 1 }'
}

claude=$(find_claude) || fail "The claude command was not found.
If you only use the desktop app: click + beside the prompt box, then Plugins, Add marketplace,
enter $SOURCE, then Add plugin.
Otherwise install Claude Code first: https://code.claude.com/docs/en/setup"

plugins=$("$claude" plugin list 2>/dev/null || true)
has() { printf '%s' "$plugins" | grep -q "$1@"; }

if [ "${1:-}" = "--uninstall" ]; then
  has twinframe || fail "Twinframe is not installed."
  "$claude" plugin uninstall twinframe@twinframe
  "$claude" plugin marketplace remove twinframe
  say "" "Twinframe is removed. Sessions already open keep it until they restart."
  exit 0
fi

version=$("$claude" --version 2>/dev/null | awk '{ print $1 }')
if is_older "${version:-0}" "$TESTED"; then
  fail "Twinframe needs Claude Code $TESTED or later; this is ${version:-an unknown version}.
Update it with:  claude update"
fi

if has twinframe; then
  say "Updating Twinframe..."
  "$claude" plugin marketplace update twinframe
  "$claude" plugin update twinframe@twinframe
else
  say "Installing Twinframe..."
  "$claude" plugin install twinframe --marketplace "$SOURCE"
fi

say "" "Done. Open a new Claude Code session: the band is above the prompt."
say "Type  /frame reactor  for your limits,  /frame breach  for what is failing."
if has session-band; then
  say "" "You also have session-band. If you see two bands, turn it off with:" "  claude plugin disable session-band@session-band"
fi
