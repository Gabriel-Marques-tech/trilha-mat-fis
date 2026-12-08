#!/usr/bin/env bash
# Junta motor (player.css + player.js) com um arquivo de lição (.js) num HTML único que abre via file://.
# Uso: build.sh <licao.js> [outra.js ...] [--open]
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
open=0
for src in "$@"; do
  if [ "$src" = "--open" ]; then open=1; continue; fi
  out="${src%.js}.html"
  {
    printf '<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
    printf '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Lição</title>\n'
    printf '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">\n'
    printf '<style>\n'; cat "$here/player.css"; printf '</style>\n'
    printf '<script>window.MathJax={tex:{inlineMath:[["$","$"]]},svg:{fontCache:"global"}};</script>\n'
    printf '<script async src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"></script>\n'
    printf '</head>\n<body>\n<script>\n'; cat "$here/player.js"; printf '\n</script>\n<script>\n'; cat "$src"; printf '\n</script>\n</body>\n</html>\n'
  } > "$out"
  echo "$out"
  if [ "$open" = 1 ]; then (xdg-open "$out" >/dev/null 2>&1 &); fi
done
