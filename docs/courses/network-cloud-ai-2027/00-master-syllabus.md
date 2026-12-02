# Master Syllabus: Network, Cloud and AI Infrastructure (2027)

> The whole course in one diagram - full notes on the visual notes page.

![Gantt chart of six phases across twenty-four weeks](/img/visual/network-cloud-ai-2027-phases.svg)


> One course. One order. One decision. If you are reading this and wondering
> which path to take, this document has already made the call. Do not run two
> curricula in parallel, and do not add a third resource to a topic that
> already has one.

The complete link register, with costs and a three-tier rule, is the next
chapter: `01-resource-library.md`. The phases below name only the primary
resource for each topic; the register lists everything else and says when not
to open it.

## Course information

| Item | Value |
|---|---|
| Course code | `network-cloud-ai-2027` |
| Title | Network, Cloud and AI Infrastructure |
| Duration | 24 weeks, 5 hours a day, 6 days a week (about 650 hours) |
| Level | Beginner to employable, with a software background assumed |
| Prerequisites | One programming language (you have PHP, Laravel, Python), basic command line, Git |
| Primary exam | BSNL SET (Telecom) 2027, projected July 2027 |
| Primary job target | Cloud support, junior DevOps, network automation, cloud network engineer |
| Long-term target | AI infrastructure engineer |
| Language | Simple English; every term defined at first use |
| Mode | Read, then do. No topic counts as studied until a command or a lab proves it |
| Cost | Zero for learning. CCNA exam fee only, and only after the SET paper |
| Assessment | Labs 40 percent, projects 35 percent, weekly quizzes 15 percent, interviews 10 percent |

## Learning objectives

By the end of this course you will be able to:

1. Explain how a packet travels from a browser to a server and back, layer by layer.
2. Subnet an IPv4 network in your head, and design a VLAN and routing plan for a small office.
3. Administer an Ubuntu server: users, permissions, services, logs, SSH, firewall, backups.
4. Diagnose "the server is up but the service is down" with commands, in a fixed order.
5. Build and troubleshoot an enterprise network in Packet Tracer: VLANs, trunking, OSPF, ACL, NAT.
6. Read a packet capture and name the fault from it.
7. Deploy an application to AWS inside a VPC with public and private subnets, correctly.
8. Containerise an application and ship it through a CI/CD pipeline on every push.
9. Rebuild the same infrastructure from Terraform, and explain why that matters.
10. Run an application on Kubernetes and explain pods, services and ingress.
11. Automate network devices with Python and Ansible: inventory, backup, diff, change.
12. Build an AI-assisted monitoring agent that detects a failure, explains it, and suggests a fix.
13. Answer 100 interview questions on Linux, networking, cloud and automation without notes.
14. Sit the BSNL SET paper with the syllabus covered and 20 full mocks behind you.

## The one decision this document makes

You have two goals that compete for the same hours:

- **The exam.** BSNL SET 2027 has a date, a syllabus and a score. It does not move.
- **The skill.** Network, cloud and AI infrastructure is a career, not an exam. It does not expire.

The decision is: **the exam sets the calendar; the skill fills the hours around it.**

Concretely:

- 5 hours a day, 6 days a week.
- 2 hours a day for SET, following the 32-week plan already in the BSNL course.
- 3 hours a day for infrastructure, following the phases below.
- From 24 May 2027 to the exam date, infrastructure drops to 1 hour a day of lab
  maintenance. The exam gets everything else.
- Job applications start in week 1. You do not wait 24 weeks to apply.

If you decide to abandon the exam, tell me and the same syllabus runs at 8 hours
a day over 18 weeks. The content does not change; only the calendar does. There
is no third plan.

## What "done" means

A week is done when all four are true:

1. You can explain the week's topic out loud for 5 minutes without notes.
2. The lab runs from a clean start and produces the expected result.
3. You wrote down what broke and how you found it.
4. The weekly quiz is above 80 percent, with every missed question reviewed.

Watching a video is not done. Reading a chapter is not done. Copying a command
from this page is not done. The lab and the explanation are done.

## Calendar at a glance

Weeks run Monday to Sunday. Start date: Monday 7 December 2026.

| Phase | Weeks | Dates | Theme | Main artifact |
|---|---|---|---|---|
| 1 | 1-4 | 7 Dec - 3 Jan | Linux and networking foundations | Broken-server diagnosis |
| 2 | 5-8 | 4 Jan - 31 Jan | CCNA core: switching, routing, security | Enterprise LAN in Packet Tracer |
| 3 | 9-12 | 1 Feb - 28 Feb | Linux operations and Python automation | Hardened web server + backup script |
| 4 | 13-16 | 1 Mar - 28 Mar | AWS cloud networking and Docker | App deployed in a private subnet |
| 5 | 17-20 | 29 Mar - 25 Apr | CI/CD, Terraform, Kubernetes | Push-to-deploy pipeline |
| 6 | 21-24 | 26 Apr - 23 May | AI infrastructure, automation, portfolio | Three projects and interview pack |
| Revision | 25+ | 24 May - exam | SET only, 1 hour of lab maintenance | 20 full mocks |

Exam-week rule: if a SET mock or a revision block collides with a lab, the mock
wins. The lab can move to Sunday. The exam cannot.

## The day, and the week

Five hours, four blocks. Same order every day, because decision fatigue is the
enemy of a 24-week plan.

| Block | Minutes | What happens |
|---|---|---|
| A | 90 | SET theory or revision, from the BSNL course |
| B | 120 | New infrastructure topic, with the terminal open |
| C | 60 | Lab for the current phase |
| D | 30 | Notes, quiz, and tomorrow's plan in the app |

The week:

- Monday to Friday: new material, blocks A to D.
- Saturday: lab or project day. No new theory.
- Sunday: 1 hour review only. Rest is part of the plan, not a reward.

If a day is lost, do not double the next day. Drop the lowest-value block
(usually D) and continue. A missed day is normal; a missed week is a decision.

## Phase 1: Linux and networking foundations (weeks 1-4)

Goal: stop guessing. Every later phase assumes these four weeks.

### Topics by week

| Week | Linux | Networking | SET overlap |
|---|---|---|---|
| 1 | Filesystem, users, permissions, processes, systemd, logs | OSI and TCP/IP in practice, encapsulation, ports | ch01 |
| 2 | Package management, services, SSH, firewall basics | IPv4, subnetting, CIDR, DNS, DHCP, NAT | ch01, ch02 |
| 3 | Disks, mounts, cron, backups, log rotation | Switching, VLANs, trunking, ARP, STP | ch02 |
| 4 | Performance basics: top, free, df, iostat | Routing, static routes, default gateway, traceroute | ch02 |

### Primary resources, one per topic

- Linux: **Linux Journey** (linuxjourney.com), sections 1 to 6.
- Linux drill: **OverTheWire Bandit**, levels 0 to 15. Drill only, not a second curriculum.
- Networking: **Cisco Skills for All**, "Networking Basics", then "Networking Devices and Initial Configuration".
- Simulator: **Cisco Packet Tracer** (already installed on your machine).
- Packet capture: **Wireshark** (official download).

### Labs

**Lab 1.1 - A service you own.** Install nginx, stop it, prove the port closes,
start it, prove the port opens, read the unit's journal. Acceptance: you can
explain the difference between "connection refused" and "connection timed out".

**Lab 1.2 - Permissions that hold.** Create a file readable only by its owner,
create a second user, prove the second user cannot read it. Acceptance: the
`ls -l` output and a one-line explanation of each permission bit.

**Lab 1.3 - The broken server.** A server answers ping but not HTTP. Write the
eight-step diagnosis with the command and what each result rules out. Acceptance:
the write-up, not the fix.

**Lab 1.4 - First network.** Two switches, four PCs, two VLANs, one router,
inter-VLAN routing. Acceptance: ping works inside a VLAN and across VLANs, and
fails where the ACL says it should.

### Phase gate

A recorded 10-minute explanation of Lab 1.3, plus the four lab artifacts in one
folder. If you cannot explain it, the phase is not done, regardless of the date.

## Phase 2: CCNA core (weeks 5-8)

Goal: the practical half of the BSNL syllabus, with hands on the CLI.

### Topics

- Switching: MAC learning, VLANs, 802.1Q trunks, inter-VLAN routing, STP, EtherChannel.
- Routing: static, OSPF neighbours and costs, default routes, floating routes.
- Services: DHCP, DNS, NAT and PAT, NTP.
- Security: ACLs, port security, SSH on devices, password policy.
- Troubleshooting: interface states, neighbour states, routing tables, captures.
- Automation basics: why NETCONF and RESTCONF exist; one Python call to a device.

### Primary resource

Your **Cisco Networking Academy** enrollment: CCNA modules 1 to 3, in order.
Packet Tracer comes with it. If the enrollment lapses, the same syllabus is on
Cisco Skills for All self-paced; same vendor, same content.

Do not add a second CCNA course. Two courses on one syllabus is how people spend
four months on week 1.

### Labs

**Lab 2.1 - Enterprise LAN.** Three departments, three VLANs, two switches, one
router, DHCP, DNS, ACL. Acceptance: a table of who can reach whom, and a test
for every cell in it.

**Lab 2.2 - Routing.** Two sites, OSPF between them, a default route to an ISP
router, NAT for the LAN. Acceptance: traceroute from a PC to the ISP loopback,
and the routing table explained line by line.

**Lab 2.3 - Capture.** Capture one ping, one TCP handshake, one DHCP exchange,
one OSPF hello. Acceptance: a one-paragraph explanation per capture, naming the
flags and the purpose.

**Lab 2.4 - Break it.** Five faults injected: wrong VLAN on a trunk, duplicate
IP, OSPF area mismatch, wrong ACL direction, NAT missing. Acceptance: time to
fix each, recorded.

### Phase gate

The enterprise LAN saved as a `.pkt` file plus a diagram and a fault log. This is
portfolio item zero: it is what you show when asked "have you configured a
network?"

## Phase 3: Linux operations and Python automation (weeks 9-12)

Goal: the server side, and the first code that touches infrastructure.

### Topics

- Web serving: nginx as reverse proxy, TLS with a free certificate, gzip, logs.
- Application hosting: gunicorn or uvicorn behind nginx, systemd units, environment files.
- Data: PostgreSQL install, backup with `pg_dump`, restore drill, cron.
- Hardening: SSH keys only, no root login, fail2ban, unattended upgrades, firewall rules.
- Observability: log rotation, `journalctl` filters, disk and memory alerts.
- Python for infrastructure: `requests`, `subprocess`, `argparse`, `json`, virtual environments.
- First automation: a health-check script with exit codes and a JSON report.

### Primary resources

- Ubuntu Server documentation (official).
- nginx documentation (official).
- PostgreSQL documentation, backup chapter.
- Python official tutorial, sections 1 to 9.

### Labs

**Lab 3.1 - Host the app.** Deploy a small FastAPI or Laravel app on the Ubuntu
server: nginx, systemd, environment file, HTTPS. Acceptance: it survives a reboot
and starts with no manual step.

**Lab 3.2 - Backup and restore.** Nightly database dump, retention of seven days,
and one full restore into a fresh database. Acceptance: the restored row count
matches, and the restore took under 15 minutes.

**Lab 3.3 - Harden it.** Keys only, root login disabled, firewall default deny,
fail2ban active. Acceptance: a second machine can log in with a key and a
password login is refused.

**Lab 3.4 - Health check.** Python script that checks disk, memory, the HTTP
endpoint and the database, prints JSON, exits non-zero on failure. Acceptance:
runs from cron and the exit code is correct.

### Phase gate

A server that reboots cleanly, a restore you have actually performed, and a
health script with a README.

## Phase 4: AWS cloud networking and Docker (weeks 13-16)

Goal: the same architecture, in someone else's data centre, with a bill attached.

### Topics

- Accounts and safety: IAM users and roles, MFA, budget alarm, free-tier limits.
- Networking: VPC, CIDR planning, public and private subnets, route tables,
  internet gateway, NAT gateway, security groups, network ACLs.
- Compute: EC2, key pairs, user data, elastic IP, load balancer.
- Storage and DNS: S3, Route 53, certificates.
- Observability: CloudWatch metrics, logs, alarms.
- Docker: images, layers, Dockerfile, volumes, networks, Compose.
- Cost: what a NAT gateway and a load balancer actually cost per month.

### Primary resources

- AWS Skill Builder, "AWS Cloud Practitioner Essentials" (free).
- AWS official VPC documentation and the VPC pricing page.
- Docker Docs, "Get started".

Do not open a second cloud provider in this phase. Azure and GCP wait until you
have one cloud job.

### Labs

**Lab 4.1 - VPC from zero.** One VPC, two public and two private subnets across
two availability zones, internet gateway, one NAT gateway, route tables.
Acceptance: a diagram you drew, plus the route table explained.

**Lab 4.2 - Deploy privately.** Application on EC2 in a private subnet, load
balancer in public subnets, database reachable only from the app security group.
Acceptance: the app answers from the internet; the database refuses a connection
from your laptop.

**Lab 4.3 - Containerise.** The same app as a Docker image, then Compose with
the database. Acceptance: `docker compose up` from a clean clone produces a
working app.

**Lab 4.4 - Bill alarm.** A budget of 5 USD with an alarm at 50 percent.
Acceptance: a screenshot of the alarm and a one-page cost estimate for the lab.

### Phase gate

A working URL, a private database, a cost estimate, and a teardown checklist that
you actually ran.

## Phase 5: CI/CD, Terraform and Kubernetes (weeks 17-20)

Goal: infrastructure as code, and a deployment that happens without you.

### Topics

- Git workflow: branches, pull requests, conventional commits.
- GitHub Actions: test, build, push image, deploy over SSH.
- Terraform: providers, state, plan and apply, variables, modules, remote state.
- Configuration management: Ansible inventory, playbooks, idempotence.
- Kubernetes: pods, deployments, services, ingress, config maps, secrets, probes.
- Observability: Prometheus basics, Grafana dashboard, alert rules.

### Primary resources

- GitHub Actions documentation (official).
- HashiCorp Terraform, "Get Started - AWS" (official).
- Ansible documentation, "Getting started".
- Kubernetes documentation, "Tutorials".
- Killercoda Kubernetes scenarios (free, browser, no install).

### Labs

**Lab 5.1 - Pipeline.** Push to main triggers tests, builds the image, deploys to
the server, and the site reflects the new commit hash. Acceptance: the commit
hash on the page matches the latest commit.

**Lab 5.2 - Rebuild in code.** The phase 4 VPC in Terraform: plan, apply, destroy,
apply again. Acceptance: destroy and re-apply produce the same architecture with
no manual console work.

**Lab 5.3 - Ansible.** One playbook configures nginx, deploys the app and sets the
firewall on a fresh server. Acceptance: run it twice; the second run changes
nothing.

**Lab 5.4 - Kubernetes.** The app on a local cluster (kind or k3s): deployment,
service, ingress, a readiness probe. Acceptance: delete a pod and watch it return.

### Phase gate

A repository where the README says: clone, set two variables, run one command,
get the architecture. If a human has to click in the AWS console, the gate fails.

## Phase 6: AI infrastructure, automation and portfolio (weeks 21-24)

Goal: the differentiator, and the evidence that gets interviews.

### Topics

- Network automation: Netmiko or Nornir, inventory, config backup, diff, safe change.
- LLM integration: API calls, prompts, structured output, cost and latency limits.
- Retrieval: chunking, embeddings, citations, and an evaluation set.
- Agents: a LangGraph state machine, tool calls, checkpoints, human approval.
- AI infrastructure: GPU basics, why data-centre networking differs, what an
  inference service needs.
- Interview craft: architecture explanation, failure stories, trade-off answers.

### Primary resources

- Netmiko documentation (official).
- LangGraph documentation (official).
- Ollama, for local models with no API bill.
- FastAPI documentation (official).

### Labs

**Lab 6.1 - Config backup.** Python tool that connects to five devices, saves
configs, diffs against yesterday, and writes a report. Acceptance: a real diff
from a changed VLAN.

**Lab 6.2 - Safe change.** A script that applies one change to one device,
verifies it, and rolls back on failure. Acceptance: a deliberately broken change
that rolled back by itself.

**Lab 6.3 - Monitoring agent.** Metrics collector plus alert rules plus an LLM
that writes the incident summary and the first three diagnostic commands.
Acceptance: stop the web service; within one minute the summary names the service
and the command to check it.

### Phase gate

Three projects, each with a README, an architecture diagram, a demo video under
5 minutes, and a test or a measured result.

## The three projects

Three substantial projects, not ten small ones. Each one carries several skills,
because that is how hiring works.

### Project 1: Production deployment platform

Stack: Python or Laravel, FastAPI, PostgreSQL, Docker, AWS, nginx, GitHub Actions.

Features: authentication, REST API, containerised app and database, HTTPS, CI/CD,
logging, monitoring, a restore drill.

Acceptance: a URL, a pipeline badge, a README with architecture and measured
numbers (response time, deploy time, cost per month).

### Project 2: Network automation platform

Stack: Python, Netmiko, Ansible, PostgreSQL, a small web dashboard.

Features: device inventory, reachability checks, scheduled config backup,
configuration history and diff, failure alerts, one guarded change workflow.

Acceptance: five devices (real, virtual or simulated), a diff view, and a change
that rolled back on failure.

### Project 3: AI infrastructure monitoring agent

Stack: Python, FastAPI, Prometheus, Grafana, Ollama, Docker.

Features: metric collection, anomaly detection, API availability checks, an LLM
incident summary, suggested diagnostic commands, an incident report.

Acceptance: a failure injected on purpose produces a correct summary and a
correct first command, with the evidence in the README.

## Certification policy

One certificate at a time, and only when the practical work is already done.

| Certificate | When | Why |
|---|---|---|
| Cisco CCNA | After the SET exam, August 2027 | The practical half of the exam syllabus; employer-recognised |
| AWS Solutions Architect Associate | After project 1, late 2027 | Cloud credibility once you have deployed |
| Nothing else in 2027 | - | CCNP, CKA and security certs wait for a job that asks for them |

You do not book CCNA before the SET paper. The reason is arithmetic: the current
exam version's published retirement date is close, the fee is about 300 USD, and
your hours are already committed. Study CCNA-level material now because it is SET
overlap; certify when the calendar is empty. Verify exam versions and fees on
Cisco's official page before booking, never from a blog.

## What this course deliberately excludes

Exclusions prevent confusion. Each one has a reason, not a preference.

| Excluded | Until | Reason |
|---|---|---|
| A second cloud (Azure, GCP) | First cloud job | One cloud, deeply, beats three shallowly |
| CCNP, CKA, security certifications | A job asks for them | Certificates follow work, not the reverse |
| Kubernetes internals and operators | After first job | You need pods and services now, not controllers |
| Multi-agent frameworks beyond LangGraph | After project 3 | One framework, understood, transfers |
| Frontend, mobile, blockchain | Not in this course | They do not serve the target roles |
| Ten small projects | Never | Three deep projects are the hiring signal |
| Paid bootcamps | Never in this plan | Every resource here is free and official |
| Watching courses without labs | Never | Completion is not evidence |

## Assessment and gates

| Component | Weight | How it is marked |
|---|---|---|
| Labs | 40 percent | Artifact exists, runs from clean, and you can explain it |
| Projects | 35 percent | README, diagram, demo, measured result |
| Weekly quiz | 15 percent | 20 questions, 80 percent to pass, missed items reviewed |
| Interviews | 10 percent | Monthly mock, scored on structure and honesty |

Gates are not deadlines. A gate that is failed is repeated, not skipped. The date
moves; the standard does not.

## Rules of engagement

1. One resource per topic. The register above is the whole list.
2. No new tool until the current lab is finished.
3. Every lab produces an artifact: a file, a diagram, a capture, a write-up.
4. Every fault gets a note: symptom, command, finding, fix, prevention.
5. Applications start in week 1, five a day, aimed at roles that use your
   existing development experience.
6. The exam calendar wins. Labs move; the paper does not.
7. Sunday is review and rest. A plan without rest lasts three weeks.
8. If you fall a week behind, cut scope, not sleep. Sleep is part of the method.

## Summary

This is one course with one order. The exam sets the date; the infrastructure
work fills the hours around it. Linux and networking first, because everything
else assumes them. Then cloud, then automation, then AI. Three projects, one
certificate at a time, and applications from the first week.

The single most important sentence in this document: **a topic is not studied
until a command or a lab proves it.**

## Practical takeaways

- Put the four blocks in your calendar tonight. A plan that lives only in a chat
  is a wish.
- Start with Lab 1.1 today; it takes 45 minutes and produces your first artifact.
- Write the broken-server diagnosis (Lab 1.3) this week, before phase 2. It is
  the most asked interview question in this field.
- Book nothing that costs money until the SET paper is over.
- Keep one folder per phase, named `phase-1` to `phase-6`. The portfolio is the
  folder, not the memory.

## Exercises

1. Draw the packet path from your browser to this page: interface, gateway, DNS,
   TCP handshake, TLS, HTTP. Name one command that proves each step.
2. Subnet `192.168.10.0/24` into four equal subnets. Write the network, broadcast
   and usable range of each, from memory, then check.
3. Write the eight-step diagnosis for "ping works, HTTP does not".
4. List the five commands you would run first on an unknown Linux server, and
   say what each one rules out.
5. Explain to a non-engineer why a private subnet needs a NAT gateway.
6. Name three things that can make a Docker image larger than it needs to be.
7. Explain what `terraform plan` proves, and what it does not prove.
8. Describe one failure you caused in a lab, and the command that found it.

## Progress tracker

Log each week in the study app under this course:

- Minutes studied per day, split between SET and infrastructure.
- Lab artifact path, one line per lab.
- Quiz score, and the questions missed.
- One sentence: what broke, and what fixed it.

At the end of 24 weeks the tracker is the CV draft: dates, hours, artifacts,
failures and fixes.
