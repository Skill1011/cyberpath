# CyberPath

Interaktive Lernplattform für Cybersecurity. Von den absoluten Grundlagen (wie funktioniert
ein Computer?) bis auf Fortgeschrittenen-Niveau, mit einem Room-System zum Mitmachen im Stil
von TryHackMe. Defensiv und bildungsorientiert: Angriffstechniken werden erklärt, damit man
sie versteht und abwehrt, immer mit dem sicheren Gegenbeispiel.

> **Recht und Ethik.** Zugriff auf oder Veränderung fremder IT-Systeme ohne Erlaubnis ist
> strafbar (in Deutschland §§ 202a–202c, 303a, 303b StGB; im UK Computer Misuse Act 1990).
> Übe ausschließlich auf eigenen Systemen oder in dafür vorgesehenen Laboren (eigene VM, DVWA,
> Metasploitable, OverTheWire, PortSwigger Academy, TryHackMe, Hack The Box).

## Screenshot

_Platzhalter: Startseite mit dem Paket-Inspektor-Hero und Room 8._

![CyberPath Startseite](assets/img/screenshot-placeholder.png)

## Funktionen

- **45 Rooms** in 7 Lernpfaden, vom ersten Bit bis zu Reverse Engineering und Cloud Security
- **Paket-Inspektor-Hero:** ein annotierter Hex-Dump eines echten HTTP-Requests, der Schicht für Schicht aufleuchtet
- **Antwortprüfung** ohne Backend: Lösungen liegen nur als SHA-256-Hash im Markup (Web Crypto API, mit JS-Fallback)
- **Terminal-Simulator** je Room: virtuelles Dateisystem, `ls cd cat pwd grep find whoami id ps netstat` plus room-eigene Befehle, History, Tab-Completion
- **Eigener Syntax-Highlighter** für Bash, HTTP, SQL, JavaScript, Python (kein Library-Ballast)
- **Globale Suche** über alle Rooms (Taste `/` oder `Strg/Cmd + K`)
- **Glossar-Tooltips** auf Fachbegriffen im Fließtext
- **Fortschritt** im `localStorage`, als JSON exportier- und wieder importierbar
- **Zugänglich:** Tastaturbedienung, sichtbarer Fokus, `prefers-reduced-motion`, Kontrast ≥ 4.5:1, responsiv bis 360 px

## Lernpfade

| Nr | Pfad | Rooms |
|----|------|-------|
| 0 | Wie ein Computer funktioniert | 6 |
| 1 | Netzwerke von Grund auf | 9 |
| 2 | Betriebssysteme für Security | 5 |
| 3 | Security-Fundamente | 6 |
| 4 | Offensive Security verstehen | 6 |
| 5 | Defensive Security | 6 |
| 6 | Fortgeschritten und Karriere | 7 |

## Lokal starten

Doppelklick auf `index.html`. Es gibt keinen Build-Step und keine externen Abhängigkeiten.

Für einen lokalen Server (optional):

```bash
python -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Technik

Reines HTML, CSS und Vanilla JavaScript. Alle Schriften liegen als WOFF2 unter `assets/fonts/`
und werden per `@font-face` eingebunden, keine externen CDNs. Das Farb- und Typo-System steckt
in `assets/css/tokens.css`; danach verwendet der Code ausschließlich Tokens.

Such- und Glossardaten liegen doppelt vor: als `assets/data/*.js` (globale Variablen, damit die
Suche auch beim Öffnen per `file://` funktioniert, wo `fetch()` lokaler JSON blockiert ist) und
als `assets/data/*.json` (Referenz für HTTP und Tooling). Die JSON-Dateien werden aus den
JS-Dateien generiert und bleiben so synchron.

## Verzeichnis

```
index.html                 Startseite: Hero, Lernpfade, Fortschritt, Rechtshinweis
soon.html                  Platzhalter für noch nicht gebaute Rooms
rooms/<nr>-<slug>.html      ein Room pro Thema
assets/css/                tokens.css, base.css, components.css
assets/js/                 main.js, room.js, terminal.js, highlight.js
assets/js/tools/           interaktive Werkzeuge (Phase 2)
assets/fonts/              selbst gehostete WOFF2
assets/data/               rooms.(js|json), glossar.(js|json)
assets/img/                Favicon und Bilder
TODO.md                    Fortschrittsliste
```

## Lizenz

MIT. Siehe [LICENSE](LICENSE).
