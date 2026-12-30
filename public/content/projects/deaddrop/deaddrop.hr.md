# Dead Drop

**Društvena igra otkrivanja ubojice koja se igra mobitelima, TV-om i sobama prave kuće.**  

---

## Pregled  

Dead Drop vodi misterij s igranjem uloga za 3 do 10 igrača u trajanju od 75 do 180 minuta. Svatko igra lika s tajnom i ciljem, a sobe kuće postaju mjesta radnje. Igrači pretražuju sobe, ispituju likove koje igra aplikacija, razmjenjuju dokaze i na kraju glasaju o tome tko je krivac.

Scenarije piše Claude, a provjerava ih validator. Rješenje je skriveno i od domaćina, pa **domaćin može igrati zajedno s ostalima**.

<p class="shot"><img src="/content/projects/deaddrop/tv.png" alt="TV tijekom drugog čina: tlocrt kuće i popis glasina"></p>

*TV tijekom čina: kuća kao mjesto radnje, mjesto zločina, soba koja je još zapečaćena i glasine koje kruže.*

---

## Značajke  

-   **Tri vrste zaslona**:  
    TV je večernje izdanje novina koje čitaju svi. Svaki mobitel je privatni spis s likom igrača, njegovom tajnom i dnevnikom svega što je pronašao. Stranica za domaćina vodi večer dalje, a da pritom ništa ne otkriva.

<p class="shot"><img src="/content/projects/deaddrop/phone.png" alt="Tri zaslona mobitela: lik, dnevnik i ispitivanje svjedoka"></p>

*Na mobitelu: vaš lik, dnevnik i ispitivanje svjedoka.*

-   **Fizički dokazi**:  
    Vrata, portreti i papiri imaju QR kodove. Papir može skenirati onaj tko ga drži, pa se njegovom predajom predaje i trag. Ključevi otvaraju zaključane sobe, a za sefove treba šifra skrivena negdje drugdje u kući.

-   **Laboratorij i pisač**:  
    Pronašli ste nešto sumnjivo? Skenirajte to, zatim kod laboratorija, i nalaz u sljedećoj stanci izlazi iz pravog pisača. Cijela kuća ima samo jedan zahtjev po činu, pa igrači moraju odlučiti što se isplati analizirati. Na isti način stižu pisma i drugi dokumenti: TV poziva jednog po jednog igrača do pisača i samo on čita svoju stranicu, osim ako je ne odluči podijeliti.

-   **Svaki put drukčija igra**:  
    Svaki od osam arhetipova ima svoj redoslijed činova, glasanja, suđenja i drugih faza. Engine poznaje samo općenite gradivne blokove, pa je nova vrsta misterija uglavnom nova YAML datoteka. Novi scenarij ne može ponoviti nedavne.

-   **Provjera scenarija**:  
    Svaki se scenarij provjerava prije igranja. Na primjer, mora biti rješiv u posljednjem činu, ali ne i ranije, a do svakog ključnog traga moraju voditi dva puta.

-   **Botovi i AI testiranje**:  
    Botovi mogu odigrati cijelu igru kako bi se testirao engine. U probnoj igri Claude igra sve likove, svakog u drugom stilu, primjerice kao tračera, površnog čitača ili detektiva, a na kraju nastaje izvještaj o greškama i propustima u dizajnu.

-   **Engleski i hrvatski**:  
    Zasloni prate jezik na kojem je scenarij napisan.

---

## Tehnologije / Korišteni alati  

-   **Backend**: Python, FastAPI, Pydantic, SQLite  
-   **Frontend**: HTML, CSS i JavaScript bez frameworka  
-   **Scenariji**: YAML, napisani i testirani uz pomoć Claudea  
-   **Ispis**: QR kartice i dokumenti u PDF-u, poslani na mrežni pisač putem IPP-a  
-   **Testiranje**: pytest, uključujući cijele igre koje igraju botovi  
-   **Infrastruktura**: Docker

---

Autor: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  

Datum: 30/12/2026  
