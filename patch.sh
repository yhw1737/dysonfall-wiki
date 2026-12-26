#!/bin/bash
# 새 패치로 넘긴다. 지금 쪽들을 지난 패치의 폴더에 얼려 두고, 바로 아래의 쪽들은 새 패치의 것이 된다.
# ./patch.sh 1.1.0             날짜는 오늘
# ./patch.sh 1.1.0 2027-02-01
# 넘긴 다음 바뀐 쪽을 고치고, changes.md와 en/changes.md 맨 위에 새 패치를 적는다
set -euo pipefail
cd "$(dirname "$0")"
new="${1:-}"
date="${2:-$(date +%F)}"
[[ "$new" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ && "$date" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]] || { sed -n '2,5p' "$0"; exit 1; }
old="$(sed -n 's/^- { version: "\([0-9.]*\)".*/\1/p' _data/patches.yml | head -1)"
[ -n "$old" ] || { echo "지금 패치를 찾지 못함"; exit 1; }
[ "$(printf '%s\n%s\n' "$old" "$new" | sort -V | tail -1)" = "$new" ] && [ "$old" != "$new" ] || { echo "$new 은 지금 패치 $old 보다 새것이 아님"; exit 1; }
[ ! -e "$old" ] || { echo "$old 폴더가 이미 있음"; exit 1; }
mkdir -p "$old" _data/navs
for page in *.md; do
    case "$page" in README.md | template.md) ;; *) cp "$page" "$old/" ;; esac
done
cp index.html search.json "$old/"
cp -R en "$old/en"
cp _data/nav.yml "_data/navs/v${old//./-}.yml"
awk -v row="- { version: \"$new\", date: $date }" '!done && /^- / { print row; done = 1 } { print }' _data/patches.yml > _data/patches.new
mv _data/patches.new _data/patches.yml
echo "$old 얼림 · 지금 $new"
