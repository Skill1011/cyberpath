/* CyberPath — Quizfragen je Pfad (Multiple Choice).
   Bundled als Global, damit die Auswertung auch über file:// läuft.
   correct = Index der richtigen Option. room = zugehöriger Room für
   den Verweis auf schwache Themen. */
window.CYBER_QUIZ = {
  0: { title: "Wie ein Computer funktioniert", questions: [
    { q: "Wie viele verschiedene Werte kann ein Byte (8 Bit) darstellen?", options: ["8", "16", "256", "1024"], correct: 2, room: "1" },
    { q: "Welche Firmware ist der Nachfolger des BIOS?", options: ["POST", "UEFI", "GRUB", "TPM"], correct: 1, room: "2" },
    { q: "Wo läuft der privilegierte Code mit vollem Hardwarezugriff?", options: ["User Space", "Kernel Space", "Auf dem Heap", "Im Cache"], correct: 1, room: "3" },
    { q: "In welchem Speicherbereich liegen lokale Variablen und Rücksprungadressen?", options: ["Heap", "Datenbereich", "Stack", "Code"], correct: 2, room: "4" },
    { q: "Welche Oktalzahl entspricht den Rechten rwxr-xr-x?", options: ["644", "755", "777", "700"], correct: 1, room: "5" }
  ] },
  1: { title: "Netzwerke von Grund auf", questions: [
    { q: "Auf welcher OSI-Schichtnummer arbeitet ein Router?", options: ["2", "3", "4", "7"], correct: 1, room: "8" },
    { q: "Wie viele Bit hat eine MAC-Adresse?", options: ["32", "48", "64", "128"], correct: 1, room: "9" },
    { q: "Wie viele Hosts sind in einem /24-Netz nutzbar?", options: ["128", "254", "255", "256"], correct: 1, room: "10" },
    { q: "Auf welchem Standard-Port lauscht HTTPS?", options: ["80", "22", "443", "8080"], correct: 2, room: "11" },
    { q: "Welcher DNS-Record bildet einen Namen auf eine IPv4-Adresse ab?", options: ["MX", "CNAME", "AAAA", "A"], correct: 3, room: "12" }
  ] },
  2: { title: "Betriebssysteme für Security", questions: [
    { q: "In welchem Verzeichnis liegt unter Linux die systemweite Konfiguration?", options: ["/home", "/etc", "/var", "/bin"], correct: 1, room: "16" },
    { q: "Welchen Exit-Code gibt ein erfolgreiches Bash-Kommando zurück?", options: ["0", "1", "-1", "200"], correct: 0, room: "17" },
    { q: "Welche Windows-Event-ID steht für eine erfolgreiche Anmeldung?", options: ["4625", "4688", "4624", "4720"], correct: 2, room: "18" },
    { q: "Welches Protokoll nutzt Active Directory mit Tickets?", options: ["NTLM", "Kerberos", "LDAP", "RADIUS"], correct: 1, room: "19" },
    { q: "Nach welchem Schema sind PowerShell-Cmdlets benannt?", options: ["Noun-Verb", "Verb-Noun", "Verb-Only", "Namespace.Method"], correct: 1, room: "20" }
  ] },
  3: { title: "Security-Fundamente", questions: [
    { q: "Wofür steht das A in der CIA-Triade?", options: ["Authentifizierung", "Autorisierung", "Verfügbarkeit", "Audit"], correct: 2, room: "21" },
    { q: "Welche Verschlüsselung nutzt ein Schlüsselpaar?", options: ["Symmetrisch", "Asymmetrisch", "Hashing", "Base64"], correct: 1, room: "22" },
    { q: "Welcher Zufallswert verhindert gleiche Passwort-Hashes?", options: ["Nonce", "Salt", "Pepper", "IV"], correct: 1, room: "23" },
    { q: "Aufklärung nur aus öffentlichen Quellen heißt?", options: ["OSINT", "Scanning", "Pivoting", "C2"], correct: 0, room: "24" },
    { q: "Welche Malware verschlüsselt Daten und fordert Lösegeld?", options: ["Wurm", "Trojaner", "Ransomware", "Spyware"], correct: 2, room: "26" }
  ] },
  4: { title: "Offensive Security verstehen", questions: [
    { q: "Welche Netzwerkeinstellung isoliert Labor-VMs vom Internet?", options: ["NAT", "Bridged", "Host-only", "Internal"], correct: 2, room: "27" },
    { q: "Welches Werkzeug ist Standard zum Port-Scannen?", options: ["Wireshark", "nmap", "Metasploit", "Burp"], correct: 1, room: "28" },
    { q: "Was verhindert SQL-Injection zuverlässig?", options: ["Escaping im Frontend", "Prepared Statements", "Rate Limiting", "HTTPS"], correct: 1, room: "29" },
    { q: "Welches Verfahren eignet sich zum Passwort-Hashing?", options: ["MD5", "SHA-1", "argon2", "Base64"], correct: 2, room: "30" },
    { q: "Welches Prinzip vergibt nur minimal nötige Rechte?", options: ["Zero Trust", "Least Privilege", "Defense in Depth", "Fail Closed"], correct: 1, room: "31" }
  ] },
  5: { title: "Defensive Security", questions: [
    { q: "Welches System sammelt Logs zentral und alarmiert?", options: ["EDR", "SIEM", "IDS", "VPN"], correct: 1, room: "33" },
    { q: "Wie viele Phasen hat der NIST-Incident-Response-Zyklus?", options: ["3", "4", "5", "7"], correct: 1, room: "34" },
    { q: "Was wird in der Forensik zuerst gesichert?", options: ["Festplatte", "RAM", "Logs", "Backups"], correct: 1, room: "35" },
    { q: "Was ist für einen Angreifer schwerer zu ändern?", options: ["IP-Adresse", "Datei-Hash", "Verhalten (TTP)", "Domainname"], correct: 2, room: "36" },
    { q: "Was kann ein IPS zusätzlich zu einem IDS?", options: ["nur melden", "Angriffe blockieren", "Logs sammeln", "verschlüsseln"], correct: 1, room: "38" }
  ] },
  6: { title: "Fortgeschritten und Karriere", questions: [
    { q: "Wie heißt das freie Reverse-Engineering-Werkzeug der NSA?", options: ["IDA", "Ghidra", "radare2", "Binary Ninja"], correct: 1, room: "39" },
    { q: "Welche Technik verwürfelt Speicheradressen bei jedem Start?", options: ["DEP", "ASLR", "Canary", "NX"], correct: 1, room: "40" },
    { q: "Welche Cloud-Fehlkonfiguration ist am berüchtigtsten?", options: ["offener S3-Bucket", "zu kleine VM", "fehlendes Logging", "alte Region"], correct: 0, room: "41" },
    { q: "Welche Analyse prüft Quellcode, ohne ihn auszuführen?", options: ["DAST", "SAST", "Fuzzing", "Pentest"], correct: 1, room: "42" },
    { q: "Welches Zertifikat ist für seine lange Praxisprüfung bekannt?", options: ["Security+", "CISSP", "OSCP", "CEH"], correct: 2, room: "45" }
  ] }
};
