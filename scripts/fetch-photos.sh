#!/bin/bash
# Trae fotos generadas (Canva o Figma) al repositorio mediante el flujo "Traer fotos de Part 1".
# Uso: scripts/fetch-photos.sh lista.txt   (cada línea: nombre URL)
set -e
R=josued1az14/Toeic-Practica
jq -n --arg p "$(cat "$1")" '{ref:"main", inputs:{pairs:$p}}' | gh api -X POST repos/$R/actions/workflows/fetch-photos.yml/dispatches --input -
sleep 12
RID=$(gh api "repos/$R/actions/workflows/fetch-photos.yml/runs?per_page=1" -q '.workflow_runs[0].id')
for i in $(seq 1 40); do
  s=$(gh api repos/$R/actions/runs/$RID -q '.status+" "+(.conclusion//"")')
  case "$s" in completed*) break;; esac; sleep 8
done
echo "run $RID: $s"
git pull --rebase -q
