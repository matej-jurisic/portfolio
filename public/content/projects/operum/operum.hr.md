# Operum  

**Osobna i kolaborativna aplikacija za praćenje podataka.**  

[![GitHub Repo](https://img.shields.io/badge/GitHub-Operum-blue?logo=github)](https://github.com/matej-jurisic/Operum)  

---

## Live Aplikacija  

[operum.app](https://operum.app)

## Pregled  

Operum je osobna i kolaborativna aplikacija za praćenje podataka. Umjesto rada s proračunskim tablicama, definirate točno koje podatke želite pratiti, kako ih pregledavati i kako ih vizualizirati, sve na jednom mjestu.

![Operum nadzorna ploča](/content/projects/operum/dashboard.png)

*Nadzorna ploča koja spaja trackere za zdravlje i posao: kartice s vrijednostima, linijski i stupčasti grafovi, scatter graf i kalendar.*

---

## Značajke  

-   **Prilagodljivi trackeri**:  
    Tracker je bilo koja kolekcija podataka koji su vam važni: popis za čitanje, dnevnik treninga, baza grešaka. Sami definirate polja, a polja mogu biti izračunata iz formule poput `{End} - {Start}`, imati pametne zadane vrijednosti ili povezivati unose iz drugog trackera.

-   **Nadzorne ploče i pogledi**:  
    Spremljeni pogledi filtriraju i sortiraju podatke trackera, s dinamičkim datumima poput "danas" ili "kraj godine" pa ostaju aktualni. Nadzorne ploče su mreže grafova, tablica, filtera i gumba za brzi unos koje se slažu povlačenjem, sa zasebnim rasporedom za desktop i mobitel.

-   **Analitika**:  
    Linijski, stupčasti, scatter, donut, kalendarski grafovi i grafovi napretka prema cilju računaju se na zahtjev, iz jednog ili više trackera. Explore je prostor za jednokratne izračune, a svaki rezultat može se dodati na nadzornu ploču.

-   **Integracije**:  
    Podaci se automatski uvoze iz intervals.icu i Firefly III. Ponovna sinkronizacija nikad ne stvara duplikate, a pristupni podaci su šifrirani.

-   **Dijeljenje i obavijesti**:  
    Trackeri se mogu dijeliti s odvojenim dozvolama za uređivanje podataka i uređivanje strukture. Pravila upozorenja šalju push obavijesti kad uvjet počne vrijediti.

![Unosi trackera](/content/projects/operum/tracker.png)

*Unosi trackera, s karticama za polja, poglede, konstante i korisnike s kojima je dijeljen.*

![Explore](/content/projects/operum/explore.png)

*Explore: jednokratna korelacija između dva trackera, spremna za dodavanje na nadzornu ploču.*

---

## Tehnologije / Korišteni alati  

-   **Backend**: .NET 9, ASP.NET Core, Entity Framework Core, PostgreSQL  
-   **Frontend**: React 19, TypeScript, Vite, Mantine, MobX  
-   **Infrastruktura**: Docker, Nginx, Prometheus, Grafana

---

Autor: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  

Datum: 15/09/2025  
Licenca: MIT  
Repozitorij: [github.com/matej-jurisic/Operum](https://github.com/matej-jurisic/Operum)  
