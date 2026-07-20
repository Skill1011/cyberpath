/* CyberPath — glossary terms for inline tooltips.
   Bundled as a global so tooltips work over file://.
   glossar.json mirrors this for HTTP/tooling. */
window.CYBER_GLOSSARY = {
  "protokoll": { term: "Protokoll", def: "Ein vereinbartes Regelwerk, das festlegt, wie zwei Geräte Nachrichten aufbauen, senden und beantworten. Ohne gemeinsames Protokoll verstehen sich zwei Rechner nicht." },
  "osi": { term: "OSI-Modell", def: "Ein Referenzmodell mit sieben Schichten, das Netzwerkkommunikation in klar getrennte Aufgaben zerlegt, von der Bitübertragung bis zur Anwendung." },
  "tcp-ip": { term: "TCP/IP-Modell", def: "Das praktisch genutzte Vier-Schichten-Modell des Internets: Netzzugang, Internet, Transport, Anwendung." },
  "kapselung": { term: "Kapselung (Encapsulation)", def: "Jede Schicht verpackt die Daten der Schicht darüber und hängt ihren eigenen Header an. Beim Empfänger wird Schicht für Schicht wieder ausgepackt." },
  "pdu": { term: "PDU", def: "Protocol Data Unit, der Name der Dateneinheit auf einer Schicht. Auf Schicht 2 heißt sie Frame, auf 3 Paket, auf 4 Segment." },
  "header": { term: "Header", def: "Vorangestellte Steuerinformation eines Pakets: Adressen, Längen, Prüfsummen. Der Header sagt der empfangenden Schicht, was zu tun ist." },
  "payload": { term: "Payload (Nutzlast)", def: "Der eigentliche Inhalt einer Dateneinheit, also alles außer den Steuer-Headern." },
  "frame": { term: "Frame (Rahmen)", def: "Die Dateneinheit auf Schicht 2. Enthält MAC-Adressen von Quelle und Ziel im lokalen Netz." },
  "paket": { term: "Paket", def: "Die Dateneinheit auf Schicht 3. Trägt Quell- und Ziel-IP-Adresse und kann über mehrere Netze geroutet werden." },
  "segment": { term: "Segment", def: "Die Dateneinheit auf Schicht 4 (TCP). Trägt Portnummern und Sequenzinformationen für eine zuverlässige Verbindung." },
  "mac": { term: "MAC-Adresse", def: "Eine 48-Bit-Hardwareadresse einer Netzwerkkarte, genutzt zur Zustellung im lokalen Netz (Schicht 2)." },
  "ip": { term: "IP-Adresse", def: "Eine logische Adresse (Schicht 3), die einen Host netzübergreifend identifiziert und Routing ermöglicht." },
  "port": { term: "Port", def: "Eine Nummer (0–65535), die auf einem Host einen bestimmten Dienst oder eine Verbindung adressiert. Web nutzt 80/443." },
  "mtu": { term: "MTU", def: "Maximum Transmission Unit: die größte Nutzlast, die ein Frame auf einer Verbindung tragen kann, bei Ethernet meist 1500 Byte." },
  "router": { term: "Router", def: "Ein Gerät auf Schicht 3, das Pakete anhand ihrer Ziel-IP zwischen verschiedenen Netzen weiterleitet." },
  "switch": { term: "Switch", def: "Ein Gerät auf Schicht 2, das Frames anhand der MAC-Adresse gezielt an den richtigen Port im lokalen Netz zustellt." },
  "bit": { term: "Bit", def: "Die kleinste Informationseinheit: 0 oder 1. Acht Bit ergeben ein Byte." },
  "byte": { term: "Byte", def: "Acht Bit, meist als zwei Hex-Ziffern dargestellt (0x00–0xFF, also 0–255)." },
  "handshake": { term: "Drei-Wege-Handshake", def: "Der TCP-Verbindungsaufbau in drei Schritten: SYN, SYN-ACK, ACK. Erst danach fließen Nutzdaten." },
  "latenz": { term: "Latenz", def: "Die Zeit, die ein Paket von Quelle zu Ziel braucht. Sie misst die Verzögerung, nicht die Datenmenge pro Sekunde." },
  "encapsulation": { term: "Encapsulation", def: "Englisch für Kapselung: das schichtweise Verpacken der Daten mit je einem eigenen Header." }
};
