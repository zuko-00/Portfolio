const QUESTION_BANK = {
  easy: [
    { topic: "OSI Model", q: "How many layers are in the OSI reference model?", options: ["4", "5", "7", "6"], answer: 2 },
    { topic: "OSI Model", q: "Which OSI layer is responsible for routing and logical addressing (IP)?", options: ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"], answer: 1 },
    { topic: "OSI Model", q: "What is the Protocol Data Unit (PDU) at the Data Link Layer?", options: ["Packet", "Segment", "Frame", "Bits"], answer: 2 },
    { topic: "OSI Model", q: "Which device operates primarily at Layer 2 using MAC addresses?", options: ["Hub", "Repeater", "Switch", "Router"], answer: 2 },
    { topic: "OSI Model", q: "Which OSI layer handles data encryption, compression, and translation?", options: ["Application Layer", "Presentation Layer", "Session Layer", "Transport Layer"], answer: 1 },
    { topic: "Topologies", q: "Which network topology connects all devices to a single central hub or switch?", options: ["Bus", "Ring", "Star", "Mesh"], answer: 2 },
    { topic: "Topologies", q: "In which topology does a break in the single backbone cable bring down the entire network?", options: ["Star", "Mesh", "Bus", "Hybrid"], answer: 2 },
    { topic: "Protocols", q: "Which port number is used by HTTPS by default?", options: ["80", "21", "443", "22"], answer: 2 },
    { topic: "Protocols", q: "Which protocol translates human-readable domain names into IP addresses?", options: ["DHCP", "DNS", "ARP", "ICMP"], answer: 1 },
    { topic: "Protocols", q: "Which transport protocol is connectionless and faster with lower overhead?", options: ["TCP", "UDP", "FTP", "SMTP"], answer: 1 },
    { topic: "IP Addressing", q: "How many bits long is an IPv4 address?", options: ["32 bits", "64 bits", "128 bits", "48 bits"], answer: 0 },
    { topic: "IP Addressing", q: "How many bits long is an IPv6 address?", options: ["32 bits", "64 bits", "128 bits", "256 bits"], answer: 2 },
    { topic: "IP Addressing", q: "What is the IPv4 loopback address used to test the local TCP/IP stack?", options: ["192.168.1.1", "127.0.0.1", "10.0.0.1", "169.254.0.1"], answer: 1 },
    { topic: "Linux", q: "Who created the Linux kernel in 1991?", options: ["Ken Thompson", "Dennis Ritchie", "Linus Torvalds", "Richard Stallman"], answer: 2 },
    { topic: "Linux", q: "Which directory in Linux contains system configuration files?", options: ["/bin", "/etc", "/var", "/tmp"], answer: 1 },
    { topic: "Linux", q: "What is the UID of the root user in Linux?", options: ["1", "1000", "0", "999"], answer: 2 },
    { topic: "Linux", q: "Which command displays your current working directory in Linux?", options: ["ls", "cd", "pwd", "whoami"], answer: 2 },
    { topic: "Cybersecurity", q: "What does the 'I' stand for in the CIA Triad?", options: ["Identity", "Integrity", "Inspection", "Isolation"], answer: 1 },
    { topic: "Cybersecurity", q: "Which Nmap flag performs a TCP SYN (half-open) scan?", options: ["-sT", "-sU", "-sS", "-sn"], answer: 2 },
    { topic: "Windows", q: "Which port does Remote Desktop Protocol (RDP) use by default?", options: ["22", "445", "3389", "3306"], answer: 2 }
  ],
  medium: [
    { topic: "Subnetting", q: "How many usable host IP addresses are available in a /26 subnet?", options: ["64", "62", "30", "126"], answer: 1 },
    { topic: "Subnetting", q: "What is the subnet mask for a /27 CIDR prefix?", options: ["255.255.255.192", "255.255.255.224", "255.255.255.240", "255.255.255.128"], answer: 1 },
    { topic: "Protocols", q: "What is the correct sequence of messages in the DHCP DORA process?", options: ["Discover, Offer, Request, Acknowledge", "Discover, Order, Reply, Acknowledge", "Detect, Offer, Request, Assign", "Discover, Open, Route, Accept"], answer: 0 },
    { topic: "Protocols", q: "Which protocol resolves a known IPv4 address to a Layer-2 MAC address on a LAN?", options: ["RARP", "DNS", "ARP", "ICMP"], answer: 2 },
    { topic: "Switching", q: "Which IEEE standard defines VLAN tagging on trunk links?", options: ["802.11", "802.1D", "802.1Q", "802.3ad"], answer: 2 },
    { topic: "Routing", q: "What is the default Administrative Distance (AD) of OSPF?", options: ["90", "100", "110", "120"], answer: 2 },
    { topic: "Pentesting", q: "Which VirtualBox network mode isolates VMs from the host and internet while allowing VM-to-VM communication?", options: ["NAT", "Bridged Adapter", "Internal Network", "Host-Only Adapter"], answer: 2 },
    { topic: "Pentesting", q: "Why is a reverse shell generally preferred over a bind shell during penetration testing?", options: ["It encrypts traffic with AES-256", "Outbound connections usually bypass inbound firewall/NAT rules", "It requires no listener on the attacker machine", "It automatically escalates privileges to root"], answer: 1 },
    { topic: "Linux", q: "What octal permission value corresponds to -rwxr-xr--?", options: ["755", "644", "754", "744"], answer: 2 },
    { topic: "Windows & AD", q: "In what order are Group Policy Objects (GPOs) applied in Active Directory?", options: ["OU -> Domain -> Site -> Local", "Local -> Site -> Domain -> OU", "Site -> Local -> OU -> Domain", "Domain -> Site -> OU -> Local"], answer: 1 }
  ],
  hard: [
    { topic: "Routing", q: "What is the Administrative Distance of eBGP versus iBGP respectively?", options: ["20 and 200", "200 and 20", "90 and 110", "110 and 120"], answer: 0 },
    { topic: "Linux PrivEsc", q: "Which command searches the filesystem for binaries with the SUID bit set?", options: ["find / -perm -2000 -type f 2>/dev/null", "find / -perm -4000 -type f 2>/dev/null", "getcap -r / 2>/dev/null", "find / -perm -1000 -type d 2>/dev/null"], answer: 1 },
    { topic: "Linux PrivEsc", q: "Which sudoers configuration option allows an attacker to inject a malicious shared library?", options: ["NOPASSWD: ALL", "env_keep+=LD_PRELOAD", "secure_path", "requiretty"], answer: 1 },
    { topic: "Active Directory", q: "Which Active Directory attack involves forging a TGT using the KRBTGT account's NTLM hash?", options: ["Silver Ticket", "Pass-the-Ticket", "Golden Ticket", "AS-REP Roasting"], answer: 2 },
    { topic: "Active Directory", q: "Which Kerberos attack targets a specific service by forging a TGS using a service account's hash?", options: ["Golden Ticket", "Silver Ticket", "Kerberoasting", "DCSync"], answer: 1 },
    { topic: "Web Security", q: "Which SQL injection technique relies on database functions like SLEEP() or WAITFOR DELAY?", options: ["Union-based SQLi", "Error-based SQLi", "Time-based Blind SQLi", "Out-of-Band SQLi"], answer: 2 },
    { topic: "Web Security", q: "Which HTTP response header mitigates Clickjacking attacks by preventing page framing?", options: ["Content-Security-Policy", "X-Frame-Options", "Strict-Transport-Security", "X-Content-Type-Options"], answer: 1 },
    { topic: "Network Security", q: "Which IPsec protocol provides confidentiality (encryption) in addition to integrity and authentication?", options: ["AH (Authentication Header)", "ESP (Encapsulating Security Payload)", "IKEv1", "GRE"], answer: 1 },
    { topic: "Pentesting", q: "In Nmap, what response on a TCP SYN scan (-sS) indicates that a port is 'filtered'?", options: ["SYN/ACK", "RST", "No response or ICMP unreachable", "FIN/ACK"], answer: 2 },
    { topic: "Android Security", q: "Which tool converts compiled Android .dex files inside an APK back into readable Java source code?", options: ["APKTool", "JADX", "ADB", "ProGuard"], answer: 1 }
  ]
};