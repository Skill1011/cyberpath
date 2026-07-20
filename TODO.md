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
  - [ ] 0x10 Linux: Shell, Rechte, Prozesse
  - [ ] 0x11 Bash-Scripting
  - [ ] 0x12 Windows-Interna
  - [ ] 0x13 Active Directory
  - [ ] 0x14 PowerShell für Verteidigung
- Pfad 3 — Security-Fundamente
  - [ ] 0x15 CIA-Triade und Bedrohungsmodell
  - [ ] 0x16 Kryptographie und PKI
  - [ ] 0x17 Authentifizierung
  - [ ] 0x18 Angreiferdenken
  - [ ] 0x19 Social Engineering und Phishing
  - [ ] 0x1A Malware-Typen und Verhalten
- Pfad 4 — Offensive Security verstehen
  - [ ] 0x1B Legales Labor aufsetzen
  - [ ] 0x1C Aufklärung und Scanning
  - [ ] 0x1D OWASP Top 10
  - [ ] 0x1E Passwortsicherheit und Hashing
  - [ ] 0x1F Rechteausweitung und Härtung
  - [ ] 0x20 Post-Exploitation aus Blue-Sicht
- Pfad 5 — Defensive Security
  - [ ] 0x21 SOC, SIEM, Log-Analyse
  - [ ] 0x22 Incident Response nach NIST
  - [ ] 0x23 Digitale Forensik
  - [ ] 0x24 Threat Intelligence und Hunting
  - [ ] 0x25 Systemhärtung und Zero Trust
  - [ ] 0x26 Netzwerkverteidigung
- Pfad 6 — Fortgeschritten und Karriere
  - [ ] 0x27 Reverse Engineering
  - [ ] 0x28 Binary Exploitation verstehen
  - [ ] 0x29 Cloud Security
  - [ ] 0x2A DevSecOps
  - [ ] 0x2B Mobile und IoT Security
  - [ ] 0x2C Recht und Compliance
  - [ ] 0x2D Karriere, Zertifikate, CTFs

### Seiten & Features
- [ ] Pfad-Übersichtsseiten `pfade/pfad-<n>.html`
- [ ] Roadmap-Seite `roadmap.html` (Inline-SVG-Graph mit Abhängigkeiten)
- [ ] Glossar-Seite `glossar.html` (durchsuchbar, A–Z)
- [ ] Ressourcen-Seite `ressourcen.html`
- [ ] Cheatsheets: Netzwerk, Linux, Windows, Krypto, Ports, HTTP-Status, nmap
- [ ] Werkzeuge `tools/`: Subnetzrechner, Hash-Generator, Base64/Hex, Caesar/XOR, Entropie-Checker
- [ ] Quiz am Ende jedes Pfads mit Auswertung
- [ ] Roadmap: erledigte Rooms einfärben

### Abschluss
- [ ] Alle internen Links prüfen, `rooms.json` aktuell halten
- [ ] Git-Repo, `.gitignore`, README
- [ ] `gh repo create cyberpath --public --source=. --push`
- [ ] GitHub Pages aktivieren, Live-URL ausgeben
