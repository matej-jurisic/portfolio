# LVGL na FPGA pločici ULX3S

**Moj završni rad: prilagodba grafičke biblioteke LVGL za FPGA pločicu sa softverskim procesorom.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-lvgl__f32c-blue?logo=github)](https://github.com/matej-jurisic/lvgl_f32c)

---

## Pregled

[LVGL](https://lvgl.io/) je C biblioteka otvorenog koda za izradu grafičkih sučelja na mikrokontrolerima. [ULX3S](https://radiona.org/ulx3s/) je FPGA pločica otvorenog koda koju su razvili Radiona.org i FER, a [F32C](https://github.com/f32c/f32c) je 32-bitna softverska procesorska jezgra koja na njoj izvršava C kod. LVGL nije radio na ovoj platformi, pa je cilj rada bio napisati potrebne upravljačke funkcije za hardver i sakriti ih iza jednostavnog API-ja.

Rezultat je `lvgl_f32c.h`. Za prikaz LVGL sučelja dovoljno je nekoliko linija koda:

```c
lv_f32c_init();

lv_display_t *display = lv_display_create(fb_hdisp, fb_vdisp);
lv_f32c_register_display(display);

while (1) {
    lv_f32c_timer_handler();
    lv_f32c_msleep(5);
}
```

<p class="shot"><img src="/content/projects/lvgl_f32c/demo.jpg" alt="LVGL na pločici ULX3S s prikazom performansi"></p>

*LVGL primjer na pločici ULX3S preko HDMI-ja, s ugrađenim prikazom FPS-a i zauzeća memorije.*

---

## Kako radi

-   **Crtanje izravno u video memoriju**:
    LVGL crta izravno u spremnik u SDRAM memoriji iz kojeg čita video kontroler pločice. Kad je slika gotova, upravljačka funkcija samo usmjeri DMA video kontrolera na nju, pa se pikseli nikad ne kopiraju.

-   **Bez treperenja uz tri spremnika**:
    Crtanje u spremnik koji je trenutno na zaslonu uzrokuje treperenje. LVGL izmjenjuje tri spremnika, dva iz F32C-a i jedan vlastiti, pa nikad ne crta u sliku koja se prikazuje.

-   **Prekid tajmera svake 1 ms**:
    LVGL mora znati koliko je vremena prošlo. Umjesto radnog čekanja, CPU registri COUNT i COMPARE generiraju prekid svake milisekunde, a procesor između prekida miruje.

-   **Prikaz performansi**:
    Opcionalni prikaz na zaslonu pokazuje FPS, vrijeme između iscrtavanja, vrijeme do prvog iscrtavanja i zauzeće memorije, što je omogućilo mjerenje svake optimizacije.

-   **Slike i unos**:
    Slike se učitavaju sa SD kartice, uz skriptu koja PNG slike pretvara u RGB565 format boje. Sedam tipki na pločici mapirano je na LVGL akcije.

Ispravio sam i upozorenja prevoditelja koja se javljaju u dva LVGL primjera kad je logiranje isključeno.

<p class="shot"><img src="/content/projects/lvgl_f32c/architecture.png" alt="Arhitektura LVGL aplikacije na ULX3S" style="max-width: 520px"></p>

*Kako LVGL_F32C povezuje LVGL s hardverom: prekid tajmera pokreće LVGL sat, a gotove slike idu na zaslon preko DMA video kontrolera.*

---

## Performanse

Performanse sam mjerio ugrađenim LVGL testom (`lv_demo_benchmark`), uvodeći jednu po jednu optimizaciju, i usporedio rezultate s objavljenim rezultatima drugih platformi ([ESP32](https://gitee.com/du-jianmin/esp-bsp/blob/master/components/esp_lvgl_port/docs/performance.md), [STM32](https://forum.lvgl.io/t/whats-your-benchmark-result/12073/6)).

**Testne platforme**

| | CPU | Rezolucija prikaza | Spremnik za crtanje |
| --- | --- | --- | --- |
| **F32C na ULX3S** | 90 MHz | 1280×720 | 640×360 (udvostručeni pikseli) |
| ESP32-S3 RGB LCD | 160 MHz | 800×480 | 800×480 |
| ESP32 8080 LCD | 160 MHz | 800×480 | 800×50 |
| STM32H723 LTDC | 550 MHz | 800×480 | 800×40 |

**Prosječni FPS, uz dodavanje jedne po jedne optimizacije**

| | **F32C na ULX3S** | ESP32-S3 | ESP32 | STM32H723 |
| --- | --- | --- | --- | --- |
| Osnovna konfiguracija | **18** | 9 | 17 | 82* |
| + optimizacija prevoditelja | **21** | 9 | 18 | |
| + CPU na 240 MHz | – | 11 | 21 | |
| + LVGL period osvježavanja 10 ms | **28** | 11 | 41 | |

*\*Nije poznato koje su optimizacije korištene.*

Konačni rezultat je prosječnih **28 FPS na 720p**, uz 98% iskorištenosti procesora. Scene s mnogo animiranih komponenti padale su na 5–10 FPS, što je glavni prostor za poboljšanje.

---

## Ograničenja

-   Unos je ograničen na sedam tipki na pločici. Sljedeći korak bili bi zasloni osjetljivi na dodir i tipkovnice.
-   Slike je potrebno pretvoriti u RGB565 prije kopiranja na SD karticu. LVGL može sam dekodirati PNG, ali za to treba registrirati datotečni sustav i priručnu memoriju za slike, pa sam zadržao jednostavniji pristup.

---

## Korištene Tehnologije / Alati

-   **Hardver**: ULX3S (Lattice ECP5 FPGA), F32C softverski procesor (MIPS)
-   **Softver**: C, LVGL 9.3.0, FatFs, make
-   **Alati**: Python (pretvorba slika), Lattice Diamond, ujprog

---

<details>
<summary><strong>Upute za instalaciju</strong></summary>

1. Dohvatiti F32C

    ```bash
    git clone https://github.com/f32c/f32c
    ```

2. Sintetizirati F32C na ULX3S pločicu pomoću Lattice Diamond 3.9. Generiranu .bit datoteku prenijeti na pločicu

    ```bash
    ujprog ulx3s_sdram_dv_imp11.bit
    ```

3. Postaviti F32C okolinu i prevesti GNU alate

    ```bash
    cd f32c/src/compiler
    ./build.sh
    cd /tmp
    cp -R f32c/* /usr/local
    rm -fr f32c
    rm -fr ~/github/gnu
    ```

4. Prevesti C biblioteke i postaviti alat make

    ```bash
    echo "export MAKEFILES=~/f32c/src/conf/f32c.mk" >> ~/.bashrc
    source ~/.bashrc
    cd ~/f32c/src/lib/src
    make -j 4
    ```

5. Dohvatiti LVGL_F32C

    ```bash
    git clone https://github.com/matej-jurisic/lvgl_f32c.git
    ```

6. Za daljnje postavljanje dovoljno je pokrenuti skriptu koja se nalazi u projektu

    ```bash
    ./setup.sh
    ```

7. Dodati LVGL_F32C u vaš kod

    ```c
    #include "lvgl_f32c.h"

    int main() {
        lv_f32c_init();

        lv_display_t *display = lv_display_create(fb_hdisp, fb_vdisp);
        lv_f32c_register_display(display);

        // Vaš LVGL kod

        while (1)
        {
            lv_f32c_timer_handler();
            lv_f32c_msleep(5);
        }
    }
    ```

8. Kompajlirati kod (preurediti Makefile ako je potrebno)

    ```bash
    make
    ```

9. Prenijeti generiranu .bin datoteku na pločicu

    ```bash
    ujprog -t -e <ime>.bin
    ```

</details>

---

Autor: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  
Datum: 17/06/2025  
Licenca: MIT  
Repozitorij: [github.com/matej-jurisic/lvgl_f32c](https://github.com/matej-jurisic/lvgl_f32c)
