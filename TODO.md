# CyberPath — Fortschritt

Statische Lernplattform für Cybersecurity. Reines HTML/CSS/Vanilla-JS, kein Build-Step,
kein CDN, per Doppelklick auf `index.html` lauffähig.

## Phase 1 — Fundament (fertig, wartet auf Freigabe)

- [x] Designsystem-Skizze gegen Vorgaben geprüft, generische Teile überarbeitet
- [x] Token-System `assets/css/tokens.css` (nur Custom Properties)
- [x] Basis-CSS `assets/css/base.css` (Reset, @font-face, Typo, Layout, Zeichentisch-Raster)
- [x] Komponenten `assets/css/components.css` (Nav, Karten, Kästen, Terminal, Tabellen, Hero)
- [x] Selbst gehostete WOFF2-Fonts (Space Grotesk, Source Sans 3, IBM Plex Mono)
- [x] Eigener Syntax-Highlighter `assets/js/highlight.js` (bash, http, sql, js, python)
- [x] Antwortprüfung `assets/js/room.js` (SHA-256 per Web Crypto + JS-Fallback)
- [x] Terminal-Simulator `assets/js/terminal.js` (FS, Befehle, History, Tab-Completion)
- [x] Globales JS `assets/js/main.js` (Nav, Suche, Glossar-Tooltips, Fortschritt, Export/Import)
- [x] Startseite `index.html` mit Paket-Inspektor-Hero
- [x] Room-Template + **Room 8 (OSI-Modell)** vollständig: Diagramm, 6 Fragen, Terminal-Übung
- [x] Suchindex `assets/data/rooms.js` + `rooms.json` (alle 45 Rooms als Metadaten)
- [x] Glossar `assets/data/glossar.js` + `glossar.json`
- [x] `soon.html` als Platzhalter für noch nicht gebaute Rooms
- [x] Rechts-/Ethikhinweis auf der Startseite und Banner im Room

## Phase 2 — Ausbau (nach Freigabe)

### Rooms
- Pfad 0 — Wie ein Computer funktioniert
  - [x] 0x01 Bits, Bytes, Hex
  - [x] 0x02 Hardware und Bootvorgang
  - [x] 0x03 Was ein Betriebssystem tut
  - [x] 0x04 Speicher: Stack, Heap, virtuell
  - [x] 0x05 Dateisysteme und Berechtigungen
  - [x] 0x06 Was ist Code?
- Pfad 1 — Netzwerke von Grund auf
  - [x] 0x07 Warum Netzwerke existieren
  - [x] 0x08 Das OSI- und TCP/IP-Modell
  - [x] 0x09 Ethernet, MAC, ARP
  - [x] 0x0A IP-Adressierung und Subnetting
  - [x] 0x0B TCP, UDP, Ports, Sockets
  - [x] 0x0C DNS von A bis Z
  - [x] 0x0D HTTP und HTTPS
  - [x] 0x0E WLAN, VPN, Proxies, Firewalls
  - [x] 0x0F Paketanalyse mit Wireshark
- Pfad 2 — Betriebssysteme für Security
  - [x] 0x10 Linux: Shell, Rechte, Prozesse
  - [x] 0x11 Bash-Scripting
  - [x] 0x12 Windows-Interna
  - [x] 0x13 Active Directory
  - [x] 0x14 PowerShell für Verteidigung
- Pfad 3 — Security-Fundamente
  - [x] 0x15 CIA-Triade und Bedrohungsmodell
  - [x] 0x16 Kryptographie und PKI
  - [x] 0x17 Authentifizierung
  - [x] 0x18 Angreiferdenken
  - [x] 0x19 Social Engineering und Phishing
  - [x] 0x1A Malware-Typen und Verhalten
- Pfad 4 — Offensive Security verstehen
  - [x] 0x1B Legales Labor aufsetzen
  - [x] 0x1C Aufklärung und Scanning
  - [x] 0x1D OWASP Top 10
  - [x] 0x1E Passwortsicherheit und Hashing
  - [x] 0x1F Rechteausweitung und Härtung
  - [x] 0x20 Post-Exploitation aus Blue-Sicht
- Pfad 5 — Defensive Security
  - [x] 0x21 SOC, SIEM, Log-Analyse
  - [x] 0x22 Incident Response nach NIST
  - [x] 0x23 Digitale Forensik
  - [x] 0x24 Threat Intelligence und Hunting
  - [x] 0x25 Systemhärtung und Zero Trust
  - [x] 0x26 Netzwerkverteidigung
- Pfad 6 — Fortgeschritten und Karriere
  - [x] 0x27 Reverse Engineering
  - [x] 0x28 Binary Exploitation verstehen
  - [x] 0x29 Cloud Security
  - [x] 0x2A DevSecOps
  - [x] 0x2B Mobile und IoT Security
  - [x] 0x2C Recht und Compliance
  - [x] 0x2D Karriere, Zertifikate, CTFs

### Seiten & Features
- [x] Alle 45 Rooms gebaut, pfadweise committet, interne Links geprüft
- [x] Pfad-Übersichtsseiten `pfade/pfad-<n>.html`
- [x] Roadmap-Seite `roadmap.html` (Inline-SVG-Graph, erledigte Rooms eingefärbt)
- [x] Glossar-Seite `glossar.html` (durchsuchbar, A–Z, 52 Begriffe)
- [x] Ressourcen-Seite `ressourcen.html`
- [x] Werkzeuge `tools/`: Subnetzrechner, Hash-Generator, Base64/Hex, Caesar/XOR, Entropie-Checker (+ Übersicht)
- [x] Glossar in globale Navigation aufgenommen
- [x] Cheatsheets: Netzwerk, Linux, Windows, Krypto, Ports, HTTP-Status, nmap (+ Übersicht)
- [x] Quiz je Pfad mit Auswertung und Verweis auf schwache Themen (7 Quizze)

### Abschluss
- [ ] Alle internen Links prüfen, `rooms.json` aktuell halten
- [ ] Git-Repo, `.gitignore`, README
- [ ] `gh repo create cyberpath --public --source=. --push`
- [ ] GitHub Pages aktivieren, Live-URL ausgeben
