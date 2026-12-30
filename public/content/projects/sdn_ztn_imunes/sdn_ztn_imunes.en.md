# SDN Zero Trust Network with IMUNES

**A Zero Trust network where every connection has to be allowed by a policy, built in the IMUNES network emulator with a Ryu SDN controller.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-sdn__ztn__imunes-blue?logo=github)](https://github.com/matej-jurisic/sdn_ztn_imunes)

---

## My Responsibilities

This was a group project at FER, built with Danijel Živković, Ivona Tomašić, Jan Komerički, Karlo Baljak and Lovro Kekez. My part:

-   Designing and building the Policy API and the Policy Manager web interface
-   Pathfinding and flow rule installation in the Ryu controller
-   Setting up DHCP and connecting DHCP and hostapd to the Policy API
-   Connecting all parts of the system to work together

---

## Overview

In a traditional network, a device that's inside is trusted. In a **Zero Trust** network nothing is trusted by default: every connection between a user and a resource has to be explicitly allowed. We built this on top of **SDN** (Software-Defined Networking), where switches don't decide where traffic goes. A central controller does, so it can apply access policies everywhere at once.

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/topology.png" alt="Network topology"></p>

*The emulated network: internal and external clients, three SDN switches, the controller, and the DHCP, RADIUS and Policy API servers.*

---

## How It Works

**1. Logging in.** An external client connects through an access point (hostapd) and authenticates with a username and password against a RADIUS server (802.1X). It then gets an IP address from DHCP, and the Policy API records which user is on which device.

**2. Every new connection is checked.** Switches start out knowing nothing. The first packet of a new connection goes to the Ryu controller, which asks the Policy API whether this user may reach this resource. The controller then installs allow or block rules on every switch along the shortest path. If the Policy API can't be reached, the answer is always deny.

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/sdn_access.png" alt="Two users with different access"></p>

*Two users on the same network: each one can reach only the server their policy allows, and pings to the other server get no reply.*

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/flow_rules.png" alt="Flow rules on a switch"></p>

*The rules the controller installed on one of the switches.*

**3. Changing access live.** Policies are managed in the Policy Manager web interface. Here an administrator changes testuser's access to the Lab Server to deny:

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/policy_manager_deny.png" alt="Policy changed to deny in the Policy Manager"></p>

The Policy API immediately tells the controller, which rewrites the existing rules on the switches:

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/policy_update.png" alt="Controller receiving the policy update"></p>

testuser's connection to the Lab Server stops straight away, without reconnecting or restarting anything:

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/ping_failed.png" alt="Ping failing after the policy change"></p>

---

## Technologies / Tools Used

-   **Network emulation**: IMUNES
-   **SDN**: Open vSwitch, Ryu controller (Python), OpenFlow 1.3
-   **Authentication**: hostapd, FreeRADIUS, 802.1X
-   **Policy API**: ASP.NET Core
-   **Policy Manager**: React, TypeScript, Vite
-   **Infrastructure**: Docker, DHCP

Setup and run instructions are in the [repository README](https://github.com/matej-jurisic/sdn_ztn_imunes#readme).

---

Author: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  
Date: 17/06/2025  
License: MIT  
Repository: [github.com/matej-jurisic/sdn_ztn_imunes](https://github.com/matej-jurisic/sdn_ztn_imunes)
