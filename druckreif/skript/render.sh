#!/bin/bash
# Baut alles und rendert die Word-Datei zur Kontrolle nach /tmp/render
set -e
cd /home/claude/db-app/skript
python3 pruefung.py && python3 grafiken.py >/dev/null && python3 build.py && node build_docx.js
zip -d Skript_Deckungsbeitragsrechnung.docx '*/' >/dev/null 2>&1 || true
SK=/root/.claude/skills/synced/73c788cf-cd72-466f-b5b7-9979952da5f9_46ed112a-1f75-4ae5-a07a-d3e9623a2c07/docx
mkdir -p /tmp/render && rm -f /tmp/render/* && cp Skript_Deckungsbeitragsrechnung.docx /tmp/render/ && cd /tmp/render
python3 $SK/scripts/office/soffice.py --headless --convert-to pdf Skript_Deckungsbeitragsrechnung.docx >/dev/null 2>&1
pdfinfo Skript_Deckungsbeitragsrechnung.pdf | grep Pages
pdftoppm -jpeg -r ${1:-50} Skript_Deckungsbeitragsrechnung.pdf p
