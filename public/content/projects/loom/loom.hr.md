# Loom

**Prostor za ciljeve, rokove i motivaciju.**  

[![GitHub Repo](https://img.shields.io/badge/GitHub-loom-blue?logo=github)](https://github.com/matej-jurisic/loom)  

---

## Pregled  

Loom je planer izgrađen oko tri koncepta: **ciljevi (Goals)**, **aktivnosti (Activities)** i **pojavljivanja (Occurrences)**. Njegovo temeljno pravilo je da nikad ne traži da bilježite cijeli život. Nema mehanizma za raspoređivanje niti statistike koja dijeli s duljinom dana, pa san, posao i putovanje nikad ne moraju biti uneseni i ništa ne daje pogrešan rezultat kad podaci nedostaju. Kalendar je vizualizacija i brz način dodavanja, a ne planer.

<img src="/content/projects/loom/daily_plan.png" alt="Loom dnevni plan" style="max-width: 480px">

*Dnevni plan: današnji raspored, nadolazeći rokovi i zadaci bez termina.*

---

## Značajke  

-   **Aktivnosti i pojavljivanja**:  
    Aktivnost je nešto što radite više puta, s opcionalnim ciljem, kategorijom i popisom podzadataka. Svaki put kad je planirate ili napravite je pojavljivanje, koje može biti bez termina, planirano, s rokom ili u vremenskom rasponu.

-   **Ciljevi**:  
    Milestone ciljevi prate ponderirane kontrolne točke s prstenom napretka, a ongoing ciljevi prikazuju heatmapu završenih aktivnosti kroz 280 dana. Ograničenje broja ciljeva u fokusu pomaže zadržati jasne prioritete.

-   **Dnevni plan i kalendar**:  
    Dnevni raspored za ono što je danas važno te kalendar s prikazom dana, 3 dana i tjedna za brzo dodavanje.

-   **Dani prilagođeni vašem ritmu**:  
    Dani prate vašu vremensku zonu i podesivu granicu dana, pa unos u 02:30 i dalje može pripadati prethodnom danu.

-   **Web i Android**:  
    Ista React aplikacija radi u pregledniku i kao nativna Android aplikacija putem Capacitora.

<img src="/content/projects/loom/goals.png" alt="Ciljevi s heatmapom kroz 280 dana" style="max-width: 480px">

*Ciljevi grupirani po statusu, s heatmapom trajnog cilja.*

![Tjedni kalendar](/content/projects/loom/calendar.png)

*Tjedni prikaz, s nadolazećim rokovima na vrhu.*

---

## Tehnologije / Korišteni alati  

-   **Backend**: .NET 10, ASP.NET Core minimal API, Entity Framework Core, SQLite  
-   **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, TanStack Query  
-   **Mobilno**: Capacitor (Android)  
-   **Testiranje**: xUnit jedinični i integracijski testovi  
-   **Infrastruktura**: Docker

---

Autor: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  

Datum: 04/08/2026  
Repozitorij: [github.com/matej-jurisic/loom](https://github.com/matej-jurisic/loom)  
