# Amplify

**Audio sustav za koncerte i klubove izgrađen na Qt Bridgesu, za The Qt Company.**

---

## Moje odgovornosti

-   **Product owner**: vođenje product backloga i zahtjeva, pretvaranje nejasnih zahtjeva u konkretne i komunikacija s klijentom
-   **Developer na Ampu**: rad na Rust aplikaciji pojačala koja radi na Raspberry Piju

---

## Pregled

Amplify je audio sustav za prostore s više dvorana i zvučnih pozornica. Sastoji se od dvije aplikacije. **Maestro** je C# desktop aplikacija u kojoj audio inženjeri pretražuju Spotify, slažu playlistu i upravljaju svim pojačalima u prostoru. **Amp** je Rust aplikacija koja radi na Raspberry Piju uz svako pojačalo i omogućuje podešavanje zvuka izravno na ekranu osjetljivom na dodir.

Obje aplikacije izgrađene su na **Qt Bridgesu**, novom Qt projektu koji donosi Qt korisnička sučelja u jezike poput C#-a i Rusta. Amplify je za The Qt Company poslužio kao stvarni test bridgeva.

<p class="shot"><img src="/content/projects/amplify/maestro.png" alt="Maestro, zaslon za podešavanje"></p>

*Maestro: spojena pojačala u bočnoj traci i zaslon za podešavanje jednog od njih, s kontrolama reprodukcije na dnu.*

<p class="shot"><img src="/content/projects/amplify/amp.png" alt="Amp na zaslonu pojačala"></p>

*Amp: zaslon s razinama na vlastitom zaslonu pojačala, uparen s Maestrom.*

---

## Značajke

-   **Integracija sa Spotifyjem**:
    Prijava Spotify računom, pretraživanje kataloga i puštanje glazbe izravno iz Maestra.

-   **Više sinkroniziranih pojačala**:
    Pojačala se dodaju u Maestro imenom i IP adresom. Glazba se na svima pušta sinkronizirano, a play/pause, glasnoća i status svakog pojačala usklađeni su s Maestrom.

-   **Radi na Raspberry Piju**:
    Amp radi na Raspberry Piju s ekranom osjetljivim na dodir postavljenim na pojačalo, pa se zvuk može podešavati odmah uz zvučnik.

---

## Od Dockera do vlastitog servera za streaming

Maestro je u početku slao audio pojačalima pokretanjem službenog Snapcast servera u Dockeru. To je značilo da svaki korisnik treba Docker, a na Windowsu i macOS-u Docker radi unutar Linux VM-a čiji je sat kasnio, zbog čega je zvuk zastajkivao. Član tima Dorijan Jančić napisao je naš vlastiti Snapcast-kompatibilni server u C#-u, pa Maestro sada sam šalje audio pojačalima, bez ikakve dodatne instalacije.

---

## Korištene Tehnologije / Alati

-   **Maestro**: C#, Qt Bridges za C#, QML, SpotifyAPI-NET, gRPC
-   **Amp**: Rust, Qt Bridges za Rust, QML, tokio, tonic (gRPC), snapcast-rs, cpal
-   **Hardver**: Raspberry Pi s ekranom osjetljivim na dodir 1480×320
-   **Proces**: Scrum s dvotjednim sprintovima, GitHub Projects

---

## Projekt za klijenta

Amplify je izrađen za **The Qt Company** u sklopu kolegija Distributed Software Development na FER-u, u studentskom timu: Danjel Frrokaj, Dorijan Jančić, Ivan Vjekoslav Rođak, Johannes Ackermann, Macéo Narbonnet, Omar Daniel Bueno Ibañez i ja.

Voditelj projekta Qt Bridges bio nam je klijent. Surađivali smo kroz cijeli projekt, uz redovite sastanke, statusna izvješća i doradu zahtjeva. Osim razvoja Amplifyja, prijavili smo više problema na koje smo naišli koristeći bridgeve. Qt R&D je od naših povratnih informacija napravio ticket s problemima poput događaja koji ne stižu do QML-a, QML singletona koji ostaju nedefinirani i problema s pokretanjem i isporukom aplikacije na macOS-u. Dio ispravaka dolazi u sljedećem izdanju C# bridgea.

---

Autor: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  
Datum: 08/12/2026  
