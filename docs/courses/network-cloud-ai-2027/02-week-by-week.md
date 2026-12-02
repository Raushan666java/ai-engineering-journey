# Week by Week: the 24-week plan in detail

> The syllabus says what the six phases are. This chapter says what happens on
> each of the 120 study days, what the Saturday lab proves, and how you know a
> week is finished.
>
> One rule above all others: a week is done when the lab runs and you can explain
> it. Not when the reading is finished.

## How to read a week

Every week has the same shape:

| Day | Block A (90 min) | Block B (120 min) | Block C (60 min) | Block D (30 min) |
|---|---|---|---|---|
| Mon-Fri | SET chapter or revision | New topic, terminal open | Drill or partial lab | Notes, quiz, tomorrow |
| Sat | - | Lab, full run | Lab write-up | Artifact filed |
| Sun | - | 60 min review only | Rest | - |

Each week below gives: the goal, five daily topics, the Saturday lab, the SET
chapter it overlaps, and a pass test. If the pass test fails, the week repeats
before the next one starts. The calendar is a target, not a debt.

## Phase 1: Linux and networking foundations

### Week 1 - The machine and the model

Goal: explain what a process, a port and a file descriptor are, and prove it.

- Mon: filesystem layout (`/etc`, `/var`, `/proc`), `ls -lah`, `file`, `stat`.
- Tue: users, groups, permissions, `chmod`, `chown`, `umask`, `sudo`.
- Wed: processes, `ps aux`, signals, `kill`, `top`, load average.
- Thu: systemd units, `systemctl`, `journalctl -u`, enable vs start.
- Fri: OSI and TCP/IP in practice: encapsulation, ports, `ss -tulpn`, `ip a`.

Lab 1.1: install nginx, prove the port opens, stop it, prove it closes, read the
unit journal. Write one paragraph on "connection refused" vs "timed out".

SET overlap: ch01, IP networks and addressing.
Primary resource: Linux Journey, sections 1-3.
Pass test: you can explain each permission bit on a file you created, and name
the command that shows which process owns port 80.
Common failure: memorising commands without the model. If you cannot say what a
socket is, redo Friday.

### Week 2 - Addresses, names and services

Goal: subnet without a calculator, and prove DNS, DHCP and NAT with commands.

- Mon: IPv4, classes, private ranges, CIDR, subnetting drill (20 questions).
- Tue: subnetting drill 2, VLSM, default gateway, `ip r`.
- Wed: DNS: `dig`, `resolvectl`, records, TTL, `/etc/hosts`.
- Thu: DHCP DORA, NAT and PAT, `curl -v`, `ss`, `traceroute`.
- Fri: SSH: keys, `ssh-copy-id`, `~/.ssh/config`, password vs key login.

Lab 1.2: create a file readable only by its owner, add a second user, prove the
second user is refused; then run the subnetting drill cold.

SET overlap: ch01, ch02.
Primary resource: Linux Journey, sections 4-5; Skills for All, Networking Basics.
Pass test: 18 of 20 subnetting questions correct, and you can trace a DNS lookup
from `/etc/hosts` to the resolver.
Common failure: learning `chmod 777` as a fix. It is never the fix.

### Week 3 - Switching and storage

Goal: VLANs and trunks on paper and in Packet Tracer; disks and cron on Linux.

- Mon: Ethernet, MAC learning, ARP, broadcast domains.
- Tue: VLANs, access vs trunk, 802.1Q, native VLAN.
- Wed: STP, root bridge, port states, why loops kill a network.
- Thu: disks, partitions, `df`, `du`, `mount`, `/etc/fstab`.
- Fri: cron, `systemd` timers, log rotation, backups and restore.

Lab 1.3: Packet Tracer, two switches, four PCs, two VLANs, one trunk. Prove
same-VLAN ping works and cross-VLAN ping fails until routing exists.

SET overlap: ch02.
Primary resource: Skills for All, Networking Devices; Packet Tracer.
Pass test: you can explain why a trunk carries tags and an access port does not.
Common failure: configuring the trunk on the wrong port. Draw the topology first.

### Week 4 - Routing and the first real network

Goal: a small enterprise network that routes, filters and survives a reboot.

- Mon: routing table, longest prefix match, static routes, default route.
- Tue: inter-VLAN routing (router on a stick), SVIs.
- Wed: ACLs: standard vs extended, direction, implicit deny.
- Thu: performance: `free`, `vmstat`, `iostat`, `dmesg`, `uptime`.
- Fri: troubleshooting method: layers, commands, evidence.

Lab 1.4: three VLANs, one router, DHCP, DNS, an ACL that permits one department
and denies another. Acceptance: a table of who reaches whom, tested cell by cell.

SET overlap: ch02.
Primary resource: Skills for All; Packet Tracer.
Pass test: the network survives a reload and the ACL denies exactly what the
table says.
Common failure: testing only the permit case. Test the deny case too.

Phase 1 gate: four artifacts and a 10-minute recorded explanation of Lab 1.3.

## Phase 2: CCNA core

### Week 5 - Switching, deeply

Goal: configure VLANs, trunks, STP and EtherChannel without a guide.

- Mon: VLAN design, voice VLAN, management VLAN.
- Tue: trunk troubleshooting, allowed lists, native VLAN mismatch.
- Wed: STP variants, portfast, BPDU guard.
- Thu: EtherChannel, LACP, load balancing.
- Fri: port security, MAC limits, violation modes.

Lab 2.1: enterprise LAN with three departments, two switches, one router, DHCP,
DNS, ACL. Acceptance: the who-reaches-whom table, every cell tested.

SET overlap: ch02.
Primary resource: NetAcad CCNA module 2; Packet Tracer.
Pass test: you can find a native VLAN mismatch from `show interfaces trunk`.
Common failure: changing STP before checking the physical topology.

### Week 6 - Routing, OSPF and the ISP edge

Goal: two sites that route to each other and to a simulated internet.

- Mon: static routing, floating static, administrative distance.
- Tue: OSPF neighbours, areas, cost, DR and BDR.
- Wed: OSPF troubleshooting: hello timers, MTU, area mismatch.
- Thu: NAT and PAT at the edge, inside and outside interfaces.
- Fri: default route propagation, route summarisation.

Lab 2.2: two sites, OSPF between them, a default route to an ISP router, NAT for
the LAN. Acceptance: traceroute from a PC to the ISP loopback, routing table
explained line by line.

SET overlap: ch02.
Primary resource: NetAcad CCNA module 2; Packet Tracer.
Pass test: you can explain every line of `show ip route` on both routers.
Common failure: NAT applied on the wrong interface. Check inside/outside first.

### Week 7 - Services, security and captures

Goal: DHCP, DNS, ACLs and a capture that proves what happened.

- Mon: DHCP server and relay, address pools, exclusions.
- Tue: DNS on a router or server, forwarders, records.
- Wed: ACL design: least privilege, placement, logging.
- Thu: Wireshark: display filters, TCP handshake, retransmissions.
- Fri: SSH on devices, passwords, banners, disable Telnet.

Lab 2.3: capture one ping, one TCP handshake, one DHCP exchange, one OSPF hello.
Acceptance: a paragraph per capture naming the flags and the purpose.

SET overlap: ch02, ch03.
Primary resource: NetAcad CCNA module 3; Wireshark.
Pass test: from a capture alone, you can say whether the server or the client
refused a connection.
Common failure: capturing on the wrong interface. Check the interface list first.

### Week 8 - Break it, fix it, explain it

Goal: diagnose five injected faults under time pressure.

- Mon: fault 1, wrong VLAN on a trunk; method and timing.
- Tue: fault 2, duplicate IP; ARP and `show arp`.
- Wed: fault 3, OSPF area mismatch; neighbour states.
- Thu: fault 4, ACL in the wrong direction; test and prove.
- Fri: fault 5, missing NAT; inside/outside evidence.

Lab 2.4: the five faults, timed, with a written fault log per fault: symptom,
command, finding, fix, prevention.

SET overlap: ch02, ch03.
Primary resource: NetAcad CCNA modules 1-3.
Pass test: each fault found in under 10 minutes with the evidence written down.
Common failure: changing config before forming a hypothesis. Write the hypothesis
first, then run one command to test it.

Phase 2 gate: the `.pkt` file, a topology diagram, and the fault log.

## Phase 3: Linux operations and Python

### Week 9 - Host the application

Goal: a service that starts on boot, survives a reboot and serves HTTPS.

- Mon: nginx as reverse proxy, server blocks, headers.
- Tue: systemd unit for the app, environment files, restart policy.
- Wed: TLS with a free certificate, renewal timer.
- Thu: gzip, caching, access and error logs.
- Fri: a deploy script that is idempotent.

Lab 3.1: deploy a small FastAPI or Laravel app behind nginx with systemd and
HTTPS. Acceptance: reboot the server, the app answers with no manual step.

SET overlap: ch03, ch04.
Primary resource: nginx docs; Ubuntu Server docs.
Pass test: `systemctl status` shows the app enabled and running after a reboot.
Common failure: running the app as root. Create a service user.

### Week 10 - Data, backup and restore

Goal: a database you can lose and restore in under 15 minutes.

- Mon: PostgreSQL install, roles, databases, `psql` basics.
- Tue: `pg_dump`, `pg_restore`, custom format, compression.
- Wed: cron schedule, retention, off-site copy.
- Thu: restore drill into a fresh database; row counts.
- Fri: monitoring disk, WAL, connections; slow query basics.

Lab 3.2: nightly dump, seven-day retention, one full restore. Acceptance: the
restored row count matches and the restore took under 15 minutes.

SET overlap: ch04.
Primary resource: PostgreSQL docs, backup chapter.
Pass test: you have actually restored, not just dumped.
Common failure: backing up to the same disk. Copy off the host.

### Week 11 - Harden the host

Goal: key-only SSH, default-deny firewall, and a brute-force blocker.

- Mon: SSH keys, `sshd_config`, no root login, allowed users.
- Tue: firewall with ufw or nftables, default deny, allow list.
- Wed: fail2ban, jails, log evidence.
- Thu: unattended upgrades, kernel and package hygiene.
- Fri: audit: open ports, listening services, sudoers.

Lab 3.3: harden the server; prove key login works and password login is refused;
prove a port that is not in the allow list is blocked.

SET overlap: ch03.
Primary resource: Ubuntu Server docs; nginx and SSH man pages.
Pass test: `ss -tulpn` shows only the ports you intended, and you can name the
owner of each.
Common failure: locking yourself out. Keep a second SSH session open.

### Week 12 - Python that touches infrastructure

Goal: a health-check tool with exit codes and JSON output.

- Mon: `requests`, timeouts, status codes, retries.
- Tue: `subprocess`, exit codes, `shutil`, `pathlib`.
- Wed: `argparse`, config files, environment variables.
- Thu: JSON reports, logging, error handling.
- Fri: cron integration, alert thresholds, a README.

Lab 3.4: health check for disk, memory, HTTP and database, JSON output, non-zero
exit on failure, runs from cron.

SET overlap: ch04.
Primary resource: Python tutorial, sections 1-9.
Pass test: break one dependency and the script exits non-zero with a useful
message.
Common failure: catching every exception and exiting 0. That is a silent failure.

Phase 3 gate: the server, the restore evidence, and the health script.

## Phase 4: AWS and Docker

### Week 13 - Account safety and VPC foundations

Goal: a VPC you can explain, with a bill that cannot surprise you.

- Mon: IAM users, roles, MFA, least privilege, root account hygiene.
- Tue: budget, alarm, free-tier limits, region choice.
- Wed: VPC, CIDR planning, subnets, availability zones.
- Thu: route tables, internet gateway, NAT gateway.
- Fri: security groups vs network ACLs, stateful vs stateless.

Lab 4.1: one VPC, two public and two private subnets, IGW, one NAT gateway,
route tables. Acceptance: a diagram you drew and the route table explained.

SET overlap: ch04.
Primary resource: AWS Skill Builder; AWS VPC docs.
Pass test: you can say which route a packet takes from a private subnet to the
internet, and what it costs.
Common failure: two NAT gateways "for high availability" on a learning budget.
One is enough this month.

### Week 14 - Compute, load balancing and private data

Goal: a public URL in front of a private database.

- Mon: EC2, AMIs, key pairs, user data, instance types.
- Tue: security groups by role, least privilege.
- Wed: application load balancer, target groups, health checks.
- Thu: RDS or a database on a private EC2; subnet groups.
- Fri: CloudWatch metrics, logs, one alarm.

Lab 4.2: app on EC2 in a private subnet, ALB in public subnets, database reachable
only from the app security group. Acceptance: the app answers publicly; the
database refuses your laptop.

SET overlap: ch04.
Primary resource: AWS Skill Builder; VPC and ALB docs.
Pass test: you can prove the database is unreachable from outside, with a command.
Common failure: putting the database in a public subnet "temporarily".

### Week 15 - Containers

Goal: the same app as an image, then as a Compose stack.

- Mon: images, layers, Dockerfile, build context.
- Tue: multi-stage builds, small images, non-root user.
- Wed: volumes, bind mounts, environment files.
- Thu: networks, service names, ports.
- Fri: Compose: app plus database, health checks, one command up.

Lab 4.3: Dockerfile and Compose for the app and database. Acceptance: a clean
clone plus `docker compose up` produces a working app.

SET overlap: ch04, ch05.
Primary resource: Docker Get Started; Play with Docker.
Pass test: you can explain why the image is the size it is, layer by layer.
Common failure: copying `node_modules` or `.env` into the image. Use `.dockerignore`.

### Week 16 - Cost, observability and teardown

Goal: know what the lab costs and remove it cleanly.

- Mon: pricing for NAT, ALB, EC2, storage; estimate the lab.
- Tue: CloudWatch dashboards and one useful alarm.
- Wed: backup and snapshot basics.
- Thu: teardown checklist; verify nothing is billing.
- Fri: rebuild from notes; what was missing.

Lab 4.4: budget alarm at 5 USD and a teardown checklist you actually ran.
Acceptance: the bill after teardown is zero or near zero.

SET overlap: ch04.
Primary resource: AWS pricing pages; CloudWatch docs.
Pass test: you can name the three resources most likely to keep billing.
Common failure: forgetting the elastic IP or the NAT gateway.

Phase 4 gate: the URL, the private database proof, the cost estimate, teardown.

## Phase 5: CI/CD, Terraform and Kubernetes

### Week 17 - A pipeline that deploys

Goal: a push that reaches production without you.

- Mon: Git branches, pull requests, conventional commits.
- Tue: GitHub Actions syntax, runners, secrets.
- Wed: test job, build job, image push.
- Thu: deploy over SSH, restart service, health check.
- Fri: rollback on failure, notifications.

Lab 5.1: push to main triggers tests, builds, deploys; the page shows the commit
hash. Acceptance: the hash on the page matches the latest commit.

SET overlap: ch05.
Primary resource: GitHub Actions docs.
Pass test: a failing test blocks the deploy.
Common failure: storing secrets in the repo. Use repository secrets.

### Week 18 - Infrastructure as code

Goal: the phase 4 VPC rebuilt from a plan, not a console.

- Mon: Terraform providers, state, plan, apply.
- Tue: variables, outputs, tfvars, environments.
- Wed: modules, remote state, locking.
- Thu: drift, import, destroy.
- Fri: least-privilege credentials for Terraform.

Lab 5.2: the VPC in Terraform; destroy and re-apply. Acceptance: same architecture,
no console clicks.

SET overlap: ch05.
Primary resource: HashiCorp Terraform tutorials.
Pass test: `terraform plan` is empty after apply.
Common failure: committing state. Add it to `.gitignore`.

### Week 19 - Configuration management

Goal: one playbook configures a fresh server completely.

- Mon: inventory, groups, variables, facts.
- Tue: tasks, modules, handlers, idempotence.
- Wed: templates for nginx and the app unit.
- Thu: roles, tags, vault for secrets.
- Fri: run twice; prove nothing changes.

Lab 5.3: Ansible configures nginx, deploys the app, sets the firewall. Acceptance:
the second run reports zero changes.

SET overlap: ch05.
Primary resource: Ansible Getting Started.
Pass test: you can explain why the second run changed nothing.
Common failure: shell commands where a module exists. Modules are idempotent.

### Week 20 - Kubernetes basics

Goal: the app on a cluster, with a probe and a self-healing pod.

- Mon: pods, deployments, replicas, labels.
- Tue: services, cluster IP, node port, ingress.
- Wed: config maps, secrets, environment injection.
- Thu: readiness and liveness probes; resource requests and limits.
- Fri: logs, `kubectl describe`, events, debugging a crash loop.

Lab 5.4: app on kind or k3s with deployment, service, ingress, readiness probe.
Acceptance: delete a pod and watch it return.

SET overlap: ch05.
Primary resource: Kubernetes tutorials; Killercoda; Minikube.
Pass test: you can find why a pod is in `CrashLoopBackOff` from events and logs.
Common failure: `latest` tags and no probes. Pin the image, add the probe.

Phase 5 gate: one repository, clone, set two variables, one command, working stack.

## Phase 6: AI infrastructure, automation and portfolio

### Week 21 - Network automation foundations

Goal: five devices, one inventory, configs backed up and diffed.

- Mon: device access, SSH keys, enable secrets, read-only accounts.
- Tue: Netmiko connect, send command, parse output.
- Wed: inventory in YAML, per-device variables.
- Thu: config backup, timestamps, diff, report.
- Fri: error handling, timeouts, logging.

Lab 6.1: backup tool for five devices, diff against yesterday, report. Acceptance:
a real diff from a changed VLAN.

SET overlap: ch02, ch05.
Primary resource: Netmiko docs.
Pass test: one device unreachable does not stop the other four.
Common failure: no timeout. One dead device hangs the whole run.

### Week 22 - Safe change and Ansible for networks

Goal: a change that verifies itself and rolls back on failure.

- Mon: change workflow: pre-check, apply, post-check.
- Tue: rollback design: save config, restore on failure.
- Wed: Ansible network modules, connection types.
- Thu: idempotence on network devices; facts and diff.
- Fri: approval gate; who can run what.

Lab 6.2: one change applied, verified, rolled back automatically when the check
fails. Acceptance: a deliberately broken change rolled back by itself.

SET overlap: ch02.
Primary resource: Ansible network docs; Netmiko.
Pass test: the tool refuses to run without a pre-check.
Common failure: no rollback path. Never change without a way back.

### Week 23 - LLMs, retrieval and agents

Goal: a monitoring agent that explains a failure and suggests the first command.

- Mon: API calls, prompts, structured output, cost and latency.
- Tue: embeddings, chunking, retrieval, citations.
- Wed: evaluation set: 20 questions, faithfulness and citation scoring.
- Thu: LangGraph: state, nodes, edges, tools, checkpoint.
- Fri: guardrails: timeouts, loop limits, human approval.

Lab 6.3: monitoring agent: metrics, alert, LLM summary, three diagnostic commands.
Acceptance: stop the web service; within a minute the summary names it.

SET overlap: ch05.
Primary resource: LangGraph docs; Ollama; FastAPI.
Pass test: the agent says "I do not know" when the evidence is missing.
Common failure: letting the model run commands directly. It proposes; a human
approves.

### Week 24 - Portfolio, interviews and the exam handover

Goal: three projects that survive a ten-minute interrogation each.

- Mon: README, architecture diagram, measured numbers.
- Tue: demo video under 5 minutes, recorded twice.
- Wed: interview drills: Linux, networking, cloud, automation.
- Thu: resume rewrite: experience first, projects second, no "fresher".
- Fri: 20 applications, referral messages, tracker updated.

Lab 6.4: portfolio review against the acceptance criteria of all three projects.

SET overlap: all chapters; switch to revision mode.
Primary resource: your own artifacts.
Pass test: a stranger can clone, run and understand each project from the README.
Common failure: a project that only runs on your machine. Test on a clean VM.

Phase 6 gate: three projects, a resume, a tracker with 100 applications.

## After week 24

From 24 May 2027 the infrastructure lane drops to 1 hour a day of lab
maintenance. The exam takes the rest. Applications continue, because a job offer
and an exam result are not mutually exclusive.

After the exam:

1. CCNA, if the job descriptions you are seeing ask for it.
2. AWS Solutions Architect Associate, after project 1 is polished.
3. The first job, which will teach more in three months than this plan does in
   six.

## What to do when the plan slips

| Situation | Response |
|---|---|
| One day missed | Drop block D, continue. Do not double Monday. |
| One week missed | Repeat the week's lab; do not skip it. Move the calendar. |
| Two weeks missed | Cut the lowest-value topic (usually Kubernetes depth), not sleep. |
| A lab will not work | Timebox to 90 minutes, write the blocker, ask, continue. |
| The exam date moves | The infra phases expand; the order does not change. |
| You want to add a course | Write why the current resource failed first. |

## Summary

One hundred and twenty days, six phases, twenty-four labs. Each week has one
goal, one lab and one pass test. The lab is the unit of progress, not the video,
not the chapter, not the certificate.

The plan is detailed enough to follow and short enough to finish. Follow it in
order, and when it slips, move the calendar instead of changing the order.

## Practical takeaways

- Print or pin the phase table. The day-to-day lives in this chapter.
- File every lab artifact under `phase-N/lab-N.M/` with a README.
- Keep a fault log from week 1; it becomes interview material.
- Review Sunday, not Saturday night.
- At the end of each phase, record a 10-minute explanation. Watch it once.

## Exercises

1. Put the 24 week goals into your calendar as all-day events.
2. Write the pass test for week 1 in your own words.
3. Name the one lab you are most likely to skip, and schedule it first.
4. Decide what "done" means for a lab, in one sentence, and keep it.
5. Mark the date of your first mock interview and your first job application.
