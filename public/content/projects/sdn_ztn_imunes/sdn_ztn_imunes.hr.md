# SDN Zero Trust mreža s IMUNES-om

**Zero Trust mreža u kojoj svaku vezu mora odobriti politika, izgrađena u mrežnom emulatoru IMUNES s Ryu SDN kontrolerom.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-sdn__ztn__imunes-blue?logo=github)](https://github.com/matej-jurisic/sdn_ztn_imunes)

---

## Moje odgovornosti

Ovo je bio grupni projekt na FER-u, izrađen s Danijelom Živkovićem, Ivonom Tomašić, Janom Komeričkim, Karlom Baljakom i Lovrom Kekezom. Moj dio:

-   Dizajn i izrada Policy API-ja i web sučelja Policy Manager
-   Pronalaženje putova i instalacija pravila toka u Ryu kontroleru
-   Postavljanje DHCP-a i povezivanje DHCP-a i hostapd-a s Policy API-jem
-   Povezivanje svih dijelova sustava u cjelinu

---

## Pregled

U klasičnoj mreži uređaj koji je unutra smatra se pouzdanim. U **Zero Trust** mreži ništa nije pouzdano unaprijed: svaka veza između korisnika i resursa mora biti izričito odobrena. Sustav smo izgradili na **SDN-u** (Software-Defined Networking), gdje switchevi ne odlučuju kamo ide promet, nego to radi središnji kontroler, pa može primijeniti politike pristupa svugdje odjednom.

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/topology.png" alt="Topologija mreže"></p>

*Emulirana mreža: unutarnji i vanjski klijenti, tri SDN switcha, kontroler te DHCP, RADIUS i Policy API poslužitelji.*

---

## Kako radi

**1. Prijava.** Vanjski klijent spaja se preko pristupne točke (hostapd) i prijavljuje korisničkim imenom i lozinkom na RADIUS poslužitelju (802.1X). Zatim dobiva IP adresu od DHCP-a, a Policy API bilježi koji je korisnik na kojem uređaju.

**2. Svaka nova veza se provjerava.** Switchevi na početku ne znaju ništa. Prvi paket nove veze ide Ryu kontroleru, koji pita Policy API smije li taj korisnik pristupiti tom resursu. Kontroler zatim instalira pravila za propuštanje ili blokiranje na svaki switch duž najkraćeg puta. Ako Policy API nije dostupan, odgovor je uvijek zabrana.

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/sdn_access.png" alt="Dva korisnika s različitim pristupom"></p>

*Dva korisnika u istoj mreži: svaki može pristupiti samo poslužitelju koji mu politika dopušta, a pingovi prema drugom poslužitelju ostaju bez odgovora.*

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/flow_rules.png" alt="Pravila toka na switchu"></p>

*Pravila koja je kontroler instalirao na jednom od switcheva.*

**3. Promjena pristupa uživo.** Politikama se upravlja u web sučelju Policy Manager. Ovdje administrator mijenja pristup korisnika testuser prema Lab Serveru u zabranu:

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/policy_manager_deny.png" alt="Politika promijenjena u zabranu u Policy Manageru"></p>

Policy API odmah obavještava kontroler, koji prepisuje postojeća pravila na switchevima:

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/policy_update.png" alt="Kontroler prima promjenu politike"></p>

Veza korisnika testuser prema Lab Serveru odmah prestaje, bez ponovnog spajanja ili ponovnog pokretanja:

<p class="shot"><img src="/content/projects/sdn_ztn_imunes/ping_failed.png" alt="Ping ne prolazi nakon promjene politike"></p>

---

## Korištene Tehnologije / Alati

-   **Mrežna emulacija**: IMUNES
-   **SDN**: Open vSwitch, Ryu kontroler (Python), OpenFlow 1.3
-   **Autentikacija**: hostapd, FreeRADIUS, 802.1X
-   **Policy API**: ASP.NET Core
-   **Policy Manager**: React, TypeScript, Vite
-   **Infrastruktura**: Docker, DHCP

Upute za postavljanje i pokretanje nalaze se u [README-u repozitorija](https://github.com/matej-jurisic/sdn_ztn_imunes#readme).

---

Autor: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  
Datum: 17/06/2025  
Licenca: MIT  
Repozitorij: [github.com/matej-jurisic/sdn_ztn_imunes](https://github.com/matej-jurisic/sdn_ztn_imunes)
