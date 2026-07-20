/* CyberPath — room index + search data.
   Bundled as a global so search works over file:// (double-click)
   where fetch() of local JSON is blocked. rooms.json mirrors this
   for HTTP/tooling. Keep both in sync when adding rooms. */
window.CYBER_PATHS = [
  { n: 0, title: "Wie ein Computer funktioniert", rooms: [1,2,3,4,5,6],
    blurb: "Bits, Hardware, Betriebssystem, Speicher: das Fundament unter allem." },
  { n: 1, title: "Netzwerke von Grund auf", rooms: [7,8,9,10,11,12,13,14,15],
    blurb: "Vom Kabel bis HTTP: wie Daten reisen und wo sie angreifbar werden." },
  { n: 2, title: "Betriebssysteme für Security", rooms: [16,17,18,19,20],
    blurb: "Linux und Windows von innen, plus Automatisierung mit Bash und PowerShell." },
  { n: 3, title: "Security-Fundamente", rooms: [21,22,23,24,25,26],
    blurb: "Schutzziele, Kryptographie, Authentifizierung, Angreiferdenken." },
  { n: 4, title: "Offensive Security verstehen", rooms: [27,28,29,30,31,32],
    blurb: "Angriffe konzeptionell, immer mit dem sicheren Gegenbeispiel." },
  { n: 5, title: "Defensive Security", rooms: [33,34,35,36,37,38],
    blurb: "SOC, Incident Response, Forensik, Härtung, Netzwerkverteidigung." },
  { n: 6, title: "Fortgeschritten und Karriere", rooms: [39,40,41,42,43,44,45],
    blurb: "Reverse Engineering, Cloud, DevSecOps, Recht, der Weg in den Beruf." }
];

window.CYBER_ROOMS = [
  { id:"1",  offset:"0x01", pfad:0, difficulty:"Einsteiger", dauer:35, ready:false, title:"Bits, Bytes, Hex", path:"rooms/1-bits-bytes-hex.html", summary:"Binär, Hex und warum Hex in der Security überall auftaucht.", keywords:["binär","hexadezimal","byte","nibble","ascii"] },
  { id:"2",  offset:"0x02", pfad:0, difficulty:"Einsteiger", dauer:40, ready:false, title:"Hardware und Bootvorgang", path:"rooms/2-hardware-boot.html", summary:"CPU, RAM, Bus, Storage und was beim Booten passiert.", keywords:["cpu","ram","uefi","bootloader","kernel","bios"] },
  { id:"3",  offset:"0x03", pfad:0, difficulty:"Einsteiger", dauer:40, ready:false, title:"Was ein Betriebssystem tut", path:"rooms/3-betriebssystem-grundlagen.html", summary:"Kernel und User Space, Syscalls, Prozesse, Scheduling.", keywords:["kernel","syscall","prozess","scheduler","user space"] },
  { id:"4",  offset:"0x04", pfad:0, difficulty:"Aufbau", dauer:45, ready:false, title:"Speicher: Stack, Heap, virtuell", path:"rooms/4-speicher-stack-heap.html", summary:"Stack, Heap, Register, virtueller Speicher als Basis der Exploit-Theorie.", keywords:["stack","heap","register","virtueller speicher","adressraum"] },
  { id:"5",  offset:"0x05", pfad:0, difficulty:"Einsteiger", dauer:35, ready:false, title:"Dateisysteme und Berechtigungen", path:"rooms/5-dateisysteme-rechte.html", summary:"Wie Dateien abgelegt werden und wie Software installiert und ausgeführt wird.", keywords:["dateisystem","berechtigungen","inode","permissions","ausführung"] },
  { id:"6",  offset:"0x06", pfad:0, difficulty:"Aufbau", dauer:40, ready:false, title:"Was ist Code?", path:"rooms/6-was-ist-code.html", summary:"Compiler vs. Interpreter, Maschinencode, ein erster Blick auf Assembly.", keywords:["compiler","interpreter","maschinencode","assembly"] },

  { id:"7",  offset:"0x07", pfad:1, difficulty:"Einsteiger", dauer:30, ready:false, title:"Warum Netzwerke existieren", path:"rooms/7-warum-netzwerke.html", summary:"Client/Server, Peer-to-Peer und wozu Protokolle da sind.", keywords:["client","server","p2p","protokoll"] },
  { id:"8",  offset:"0x08", pfad:1, difficulty:"Einsteiger", dauer:45, ready:true,  title:"Das OSI- und TCP/IP-Modell", path:"rooms/8-osi-modell.html", summary:"Sieben Schichten, Kapselung und wie eine Anfrage durch den Stack reist.", keywords:["osi","tcp/ip","schichten","kapselung","header","pdu"] },
  { id:"9",  offset:"0x09", pfad:1, difficulty:"Einsteiger", dauer:40, ready:false, title:"Ethernet, MAC, ARP", path:"rooms/9-ethernet-arp.html", summary:"Rahmen, MAC-Adressen, Switches und warum ARP so leicht zu täuschen ist.", keywords:["ethernet","mac","switch","arp","spoofing"] },
  { id:"10", offset:"0x0A", pfad:1, difficulty:"Aufbau", dauer:50, ready:false, title:"IP-Adressierung und Subnetting", path:"rooms/10-ip-subnetting.html", summary:"CIDR, NAT, IPv6, mit eigenem Subnetzrechner.", keywords:["ip","subnetting","cidr","nat","ipv6"] },
  { id:"11", offset:"0x0B", pfad:1, difficulty:"Aufbau", dauer:40, ready:false, title:"TCP, UDP, Ports, Sockets", path:"rooms/11-tcp-udp-ports.html", summary:"Drei-Wege-Handshake, Ports, Verbindungszustände.", keywords:["tcp","udp","handshake","port","socket","syn"] },
  { id:"12", offset:"0x0C", pfad:1, difficulty:"Aufbau", dauer:45, ready:false, title:"DNS von A bis Z", path:"rooms/12-dns.html", summary:"Resolver, Record-Typen, Zonen, Caching und warum DNS ein Dauerziel ist.", keywords:["dns","resolver","record","zone","cache","a-record"] },
  { id:"13", offset:"0x0D", pfad:1, difficulty:"Aufbau", dauer:45, ready:false, title:"HTTP und HTTPS", path:"rooms/13-http-https.html", summary:"Methoden, Header, Statuscodes, Cookies, Sessions, REST.", keywords:["http","https","header","cookie","session","rest","tls"] },
  { id:"14", offset:"0x0E", pfad:1, difficulty:"Aufbau", dauer:40, ready:false, title:"WLAN, VPN, Proxies, Firewalls", path:"rooms/14-wlan-vpn-firewall.html", summary:"Routing, VLANs und die Bausteine der Perimeterverteidigung.", keywords:["wlan","vpn","proxy","firewall","vlan","routing"] },
  { id:"15", offset:"0x0F", pfad:1, difficulty:"Aufbau", dauer:45, ready:false, title:"Paketanalyse mit Wireshark", path:"rooms/15-paketanalyse.html", summary:"Captures lesen anhand abgedruckter Beispiele.", keywords:["wireshark","capture","pcap","filter","analyse"] },

  { id:"16", offset:"0x10", pfad:2, difficulty:"Aufbau", dauer:50, ready:false, title:"Linux: Shell, Rechte, Prozesse", path:"rooms/16-linux-grundlagen.html", summary:"Dateisystem, systemd, Logs und die Kommandozeile.", keywords:["linux","shell","systemd","logs","permissions"] },
  { id:"17", offset:"0x11", pfad:2, difficulty:"Aufbau", dauer:45, ready:false, title:"Bash-Scripting", path:"rooms/17-bash-scripting.html", summary:"Automatisierung mit Variablen, Schleifen, Pipes.", keywords:["bash","script","pipe","variable","schleife"] },
  { id:"18", offset:"0x12", pfad:2, difficulty:"Aufbau", dauer:45, ready:false, title:"Windows-Interna", path:"rooms/18-windows-interna.html", summary:"Registry, Dienste, Prozesse, Event Logs.", keywords:["windows","registry","dienste","event log"] },
  { id:"19", offset:"0x13", pfad:2, difficulty:"Fortgeschritten", dauer:55, ready:false, title:"Active Directory", path:"rooms/19-active-directory.html", summary:"Domains, Kerberos, NTLM, Gruppenrichtlinien.", keywords:["active directory","kerberos","ntlm","gpo","domain"] },
  { id:"20", offset:"0x14", pfad:2, difficulty:"Aufbau", dauer:45, ready:false, title:"PowerShell für Verteidigung", path:"rooms/20-powershell.html", summary:"Administration und Defense mit PowerShell.", keywords:["powershell","cmdlet","administration","defense"] },

  { id:"21", offset:"0x15", pfad:3, difficulty:"Einsteiger", dauer:35, ready:false, title:"CIA-Triade und Bedrohungsmodell", path:"rooms/21-cia-triade.html", summary:"Risiko vs. Schwachstelle vs. Bedrohung.", keywords:["cia","vertraulichkeit","integrität","verfügbarkeit","risiko","threat model"] },
  { id:"22", offset:"0x16", pfad:3, difficulty:"Aufbau", dauer:55, ready:false, title:"Kryptographie und PKI", path:"rooms/22-kryptographie.html", summary:"Symmetrisch, asymmetrisch, Hashing, Signaturen, TLS, PKI.", keywords:["krypto","aes","rsa","hash","signatur","tls","pki"] },
  { id:"23", offset:"0x17", pfad:3, difficulty:"Aufbau", dauer:45, ready:false, title:"Authentifizierung", path:"rooms/23-authentifizierung.html", summary:"Passwörter, Salting, MFA, SSO, OAuth/OIDC, JWT.", keywords:["auth","mfa","sso","oauth","oidc","jwt","salt"] },
  { id:"24", offset:"0x18", pfad:3, difficulty:"Aufbau", dauer:40, ready:false, title:"Angreiferdenken", path:"rooms/24-angreiferdenken.html", summary:"Cyber Kill Chain, MITRE ATT&CK, Aufklärungsphasen.", keywords:["kill chain","mitre","att&ck","recon","ttp"] },
  { id:"25", offset:"0x19", pfad:3, difficulty:"Einsteiger", dauer:35, ready:false, title:"Social Engineering und Phishing", path:"rooms/25-social-engineering.html", summary:"Manipulation erkennen und Phishing entlarven.", keywords:["social engineering","phishing","pretexting","manipulation"] },
  { id:"26", offset:"0x1A", pfad:3, difficulty:"Aufbau", dauer:40, ready:false, title:"Malware-Typen und Verhalten", path:"rooms/26-malware-typen.html", summary:"Verhaltensanalyse statt Bauanleitung.", keywords:["malware","virus","ransomware","trojaner","verhalten"] },

  { id:"27", offset:"0x1B", pfad:4, difficulty:"Aufbau", dauer:50, ready:false, title:"Legales Labor aufsetzen", path:"rooms/27-labor-aufsetzen.html", summary:"VirtualBox, Kali, Metasploitable, DVWA, Netz isolieren.", keywords:["labor","virtualbox","kali","dvwa","metasploitable","vm"] },
  { id:"28", offset:"0x1C", pfad:4, difficulty:"Fortgeschritten", dauer:50, ready:false, title:"Aufklärung und Scanning", path:"rooms/28-recon-scanning.html", summary:"Was ein Scan verrät und wie ein Verteidiger ihn bemerkt.", keywords:["recon","scan","nmap","enumeration","ids"] },
  { id:"29", offset:"0x1D", pfad:4, difficulty:"Fortgeschritten", dauer:70, ready:false, title:"OWASP Top 10", path:"rooms/29-owasp-top-10.html", summary:"Pro Schwachstelle: wie sie entsteht, verwundbarer Code, sicherer Code.", keywords:["owasp","injection","xss","sqli","csrf","broken access"] },
  { id:"30", offset:"0x1E", pfad:4, difficulty:"Aufbau", dauer:45, ready:false, title:"Passwortsicherheit und Hashing", path:"rooms/30-passwortsicherheit.html", summary:"Wörterbuchangriffe, Rainbow Tables, bcrypt/argon2, mit Entropie-Checker.", keywords:["passwort","hash","bcrypt","argon2","rainbow table","entropie"] },
  { id:"31", offset:"0x1F", pfad:4, difficulty:"Fortgeschritten", dauer:50, ready:false, title:"Rechteausweitung und Härtung", path:"rooms/31-rechteausweitung.html", summary:"Fehlkonfigurationen, SUID, unsichere Dienste und ihre Härtung.", keywords:["privesc","suid","fehlkonfiguration","härtung","least privilege"] },
  { id:"32", offset:"0x20", pfad:4, difficulty:"Fortgeschritten", dauer:45, ready:false, title:"Post-Exploitation aus Blue-Sicht", path:"rooms/32-post-exploitation-blue.html", summary:"Worauf ein Blue Team nach einem Einbruch achtet.", keywords:["post-exploitation","persistence","blue team","detection"] },

  { id:"33", offset:"0x21", pfad:5, difficulty:"Aufbau", dauer:45, ready:false, title:"SOC, SIEM, Log-Analyse", path:"rooms/33-soc-siem.html", summary:"Alerting, Korrelation, Arbeit im Security Operations Center.", keywords:["soc","siem","log","alert","korrelation"] },
  { id:"34", offset:"0x22", pfad:5, difficulty:"Aufbau", dauer:45, ready:false, title:"Incident Response nach NIST", path:"rooms/34-incident-response.html", summary:"Phasen, Playbooks, Eindämmung.", keywords:["incident response","nist","playbook","containment"] },
  { id:"35", offset:"0x23", pfad:5, difficulty:"Fortgeschritten", dauer:50, ready:false, title:"Digitale Forensik", path:"rooms/35-forensik.html", summary:"Datenträger, Memory, Chain of Custody.", keywords:["forensik","memory","disk image","chain of custody"] },
  { id:"36", offset:"0x24", pfad:5, difficulty:"Fortgeschritten", dauer:45, ready:false, title:"Threat Intelligence und Hunting", path:"rooms/36-threat-intelligence.html", summary:"IOCs, TTPs, proaktives Threat Hunting.", keywords:["threat intel","ioc","ttp","hunting"] },
  { id:"37", offset:"0x25", pfad:5, difficulty:"Aufbau", dauer:45, ready:false, title:"Systemhärtung und Zero Trust", path:"rooms/37-systemhaertung.html", summary:"Baselines, Patch-Management, Least Privilege, Zero Trust.", keywords:["härtung","baseline","patch","zero trust","least privilege"] },
  { id:"38", offset:"0x26", pfad:5, difficulty:"Fortgeschritten", dauer:45, ready:false, title:"Netzwerkverteidigung", path:"rooms/38-netzwerkverteidigung.html", summary:"IDS/IPS, Segmentierung, Honeypots.", keywords:["ids","ips","segmentierung","honeypot"] },

  { id:"39", offset:"0x27", pfad:6, difficulty:"Fortgeschritten", dauer:55, ready:false, title:"Reverse Engineering", path:"rooms/39-reverse-engineering.html", summary:"Statisch vs. dynamisch, Ghidra-Grundlagen.", keywords:["reverse engineering","ghidra","disassembler","static analysis"] },
  { id:"40", offset:"0x28", pfad:6, difficulty:"Fortgeschritten", dauer:60, ready:false, title:"Binary Exploitation verstehen", path:"rooms/40-binary-exploitation.html", summary:"Buffer Overflow verstehen und warum ASLR, DEP, Canaries ihn stoppen.", keywords:["buffer overflow","aslr","dep","stack canary","exploit"] },
  { id:"41", offset:"0x29", pfad:6, difficulty:"Fortgeschritten", dauer:50, ready:false, title:"Cloud Security", path:"rooms/41-cloud-security.html", summary:"Shared Responsibility, IAM, S3-Fehlkonfigurationen, Container, Kubernetes.", keywords:["cloud","iam","s3","container","kubernetes","shared responsibility"] },
  { id:"42", offset:"0x2A", pfad:6, difficulty:"Fortgeschritten", dauer:50, ready:false, title:"DevSecOps", path:"rooms/42-devsecops.html", summary:"SAST/DAST, Dependency Scanning, Secrets, Supply-Chain.", keywords:["devsecops","sast","dast","secrets","supply chain"] },
  { id:"43", offset:"0x2B", pfad:6, difficulty:"Aufbau", dauer:40, ready:false, title:"Mobile und IoT Security", path:"rooms/43-mobile-iot.html", summary:"Angriffsflächen von Smartphones und vernetzten Geräten.", keywords:["mobile","ios","android","iot","firmware"] },
  { id:"44", offset:"0x2C", pfad:6, difficulty:"Aufbau", dauer:40, ready:false, title:"Recht und Compliance", path:"rooms/44-recht-compliance.html", summary:"DSGVO, ISO 27001, NIS2, BSI-Grundschutz.", keywords:["dsgvo","iso 27001","nis2","bsi","compliance"] },
  { id:"45", offset:"0x2D", pfad:6, difficulty:"Einsteiger", dauer:35, ready:false, title:"Karriere, Zertifikate, CTFs", path:"rooms/45-karriere.html", summary:"Rollen, Security+, eJPT, OSCP, CISSP, Homelab, Bug Bounty.", keywords:["karriere","zertifikat","oscp","security+","ctf","bug bounty"] }
];
