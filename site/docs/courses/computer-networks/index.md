---
id: index
slug: /computer-networks
title: "Computer Networks — Complete Course Textbook"
description: "This course provides a comprehensive study of computer networking from the physical layer through the application layer. Students examine protocol"
---

# Computer Networks — Complete Course Textbook

**Course Code:** CN-401  
**Level:** Undergraduate / Graduate  
**Prerequisites:** Basic operating systems, data structures, discrete mathematics

## Course Description

This course provides a comprehensive study of computer networking from the physical layer through the application layer. Students examine protocol architectures, network algorithms, performance analysis, and the engineering principles that govern modern network infrastructure. The course balances theoretical foundations with practical implementation through socket programming, packet analysis, and network configuration exercises.

## Learning Outcomes

Upon completion, students will be able to:

1. Explain the layered architecture of computer networks and the function of each layer in the OSI and TCP/IP reference models.
2. Analyze the principles of data transmission, multiplexing, and switching at the physical and data link layers.
3. Design and evaluate medium access control protocols for shared and switched networks.
4. Configure IP addressing schemes using subnetting, CIDR, and NAT.
5. Compare and contrast routing algorithms including distance vector, link state, and path vector protocols.
6. Explain TCP connection management, flow control, and congestion control mechanisms.
7. Develop network applications using the socket API in C and Python.
8. Analyze network traffic using packet capture and diagnostic tools.
9. Describe the fundamental principles of network security including encryption, authentication, and firewall architectures.
10. Evaluate modern networking paradigms including SDN, cloud networking, and emerging transport protocols.

## Textbook

### Chapter List

| # | Title | Topics |
|---|-------|--------|
| 1 | Introduction | Uses of networks, network hardware, network software, reference models, standardization |
| 2 | Physical Layer | Guided media, wireless, multiplexing, switching, telephone system |
| 3 | Data Link Layer | Services, framing, error detection/correction, flow control |
| 4 | Medium Access Control | ALOHA, CSMA/CD, CSMA/CA, collision-free protocols, Ethernet, MAC addressing |
| 5 | Ethernet Switching | Ethernet evolution, bridges, spanning tree, VLANs, MPLS |
| 6 | Network Layer | IPv4/IPv6, subnetting, CIDR, NAT, DHCP, ARP, ICMP |
| 7 | Routing | Distance vector, link state, path vector, multicast, anycast |
| 8 | Transport Layer | UDP, TCP, connection management, ports, sockets |
| 9 | TCP Congestion Control | Flow control, slow start, congestion avoidance, fast retransmit, Tahoe, Reno, Cubic |
| 10 | Application Layer | DNS, HTTP/1.1/2/3, SMTP, FTP, DHCP, SNMP |
| 11 | Network Security | Cryptography, digital signatures, firewalls, VPNs, IPSec, TLS |
| 12 | Wireless Networks | 802.11, Bluetooth, 4G/LTE, 5G, mobility management |
| 13 | Socket Programming | Socket API, TCP/UDP client/server, select/poll/epoll, C/Python |
| 14 | Software-Defined Networking | Control vs data plane, OpenFlow, NFV, overlay networks |
| 15 | Web APIs and Protocols | REST, WebSockets, gRPC, GraphQL, SSE, WebRTC |
| 16 | Cloud Networking | VPC, load balancers, CDN, DNS management, Direct Connect |
| 17 | Troubleshooting | ping, traceroute, tcpdump, Wireshark, iperf, common issues |
| 18 | Modern Networking | QUIC, HTTP/3, 5G core, IoT, edge computing, network automation |
| 19 | From Keystroke to Response | How the OS and the network work together: interrupts, syscalls, sockets, handshakes, routing, latency |

## Grading Scheme

| Component | Weight |
|-----------|--------|
| Problem Sets (6) | 30% |
| Midterm Examination | 25% |
| Final Examination | 30% |
| Programming Assignments (3) | 15% |

## Recommended Reading

- Kurose & Ross, *Computer Networking: A Top-Down Approach*, 8th Edition
- Peterson & Davie, *Computer Networks: A Systems Approach*, 6th Edition
- Stevens, *TCP/IP Illustrated, Volumes 1–3*
- Forouzan, *Data Communications and Networking*, 5th Edition

---

*Last updated: June 2026*


## Course practice checkpoint

Decide whether 192.168.1.62 and 192.168.1.65 belong to the same /26 subnet.

**Answer check.** No. The first belongs to 192.168.1.0/26 and the second to 192.168.1.64/26.
