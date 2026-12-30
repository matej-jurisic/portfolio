# LVGL on the ULX3S FPGA board

**My bachelor's thesis: porting the LVGL graphics library to an FPGA board running a soft-core CPU.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-lvgl__f32c-blue?logo=github)](https://github.com/matej-jurisic/lvgl_f32c)

---

## Overview

[LVGL](https://lvgl.io/) is an open source C library for building graphical interfaces on microcontrollers. [ULX3S](https://radiona.org/ulx3s/) is an open source FPGA board developed by Radiona.org together with FER, and [F32C](https://github.com/f32c/f32c) is a 32-bit soft-core CPU that runs C code on it. LVGL didn't run on this setup, so the goal of the thesis was to write the hardware drivers it needs and hide them behind a simple API.

The result is `lvgl_f32c.h`. Getting an LVGL interface on screen takes only a few lines:

```c
lv_f32c_init();

lv_display_t *display = lv_display_create(fb_hdisp, fb_vdisp);
lv_f32c_register_display(display);

while (1) {
    lv_f32c_timer_handler();
    lv_f32c_msleep(5);
}
```

<p class="shot"><img src="/content/projects/lvgl_f32c/demo.jpg" alt="LVGL running on the ULX3S with the performance monitor on screen"></p>

*An LVGL demo running on the ULX3S over HDMI, with the built-in performance monitor showing FPS and memory usage.*

---

## How It Works

-   **Drawing straight into video memory**:
    LVGL draws directly into the SDRAM framebuffer that the board's video controller reads from. When a frame is finished, the driver only has to point the video controller's DMA at it, so no pixels are ever copied.

-   **Flicker-free with three buffers**:
    Drawing into the buffer that is currently on screen causes flicker. LVGL rotates between three buffers, two from F32C and one of its own, so it never draws into the frame being displayed.

-   **A 1 ms timer interrupt**:
    LVGL needs to know how much time has passed. Instead of a busy-wait loop, the CPU's COUNT and COMPARE registers fire an interrupt every millisecond, and the CPU sleeps between interrupts.

-   **Performance monitor**:
    An optional overlay shows FPS, time between frames, time to first frame and memory usage, which made it possible to measure every optimisation.

-   **Images and input**:
    Images are loaded from an SD card, with a script that converts PNGs into the board's RGB565 colour format. The board's seven buttons are mapped to LVGL keys.

I also fixed compiler warnings that appear in two LVGL examples when logging is disabled.

<p class="shot"><img src="/content/projects/lvgl_f32c/architecture.png" alt="Architecture of an LVGL application on the ULX3S" style="max-width: 520px"></p>

*How LVGL_F32C connects LVGL to the hardware: the timer interrupt feeds LVGL's clock, and finished frames go to the screen through the video controller's DMA (diagram labels are in Croatian).*

---

## Performance

I measured performance with LVGL's built-in benchmark (`lv_demo_benchmark`), applying one optimisation at a time, and compared the results with published numbers for other boards ([ESP32](https://gitee.com/du-jianmin/esp-bsp/blob/master/components/esp_lvgl_port/docs/performance.md), [STM32](https://forum.lvgl.io/t/whats-your-benchmark-result/12073/6)).

**Test setups**

| | CPU | Output resolution | Draw buffer |
| --- | --- | --- | --- |
| **F32C on ULX3S** | 90 MHz | 1280×720 | 640×360 (pixel-doubled) |
| ESP32-S3 RGB LCD | 160 MHz | 800×480 | 800×480 |
| ESP32 8080 LCD | 160 MHz | 800×480 | 800×50 |
| STM32H723 LTDC | 550 MHz | 800×480 | 800×40 |

**Average FPS, adding one optimisation at a time**

| | **F32C on ULX3S** | ESP32-S3 | ESP32 | STM32H723 |
| --- | --- | --- | --- | --- |
| Base configuration | **18** | 9 | 17 | 82* |
| + compiler optimisation | **21** | 9 | 18 | |
| + CPU at 240 MHz | – | 11 | 21 | |
| + 10 ms LVGL refresh period | **28** | 11 | 41 | |

*\*Optimisations used are unknown.*

The final result was an average of **28 FPS at 720p**, with the CPU at 98% load. Scenes with many animated components dropped to 5–10 FPS, which is the main area left to improve.

---

## Limitations

-   Input is limited to the seven onboard buttons. Touchscreens and keyboards would be the next step.
-   Images have to be converted to RGB565 before being copied to the SD card. LVGL can decode PNGs itself, but that needs a registered file system and an image cache, so I kept the simpler approach.

---

## Technologies / Tools Used

-   **Hardware**: ULX3S (Lattice ECP5 FPGA), F32C soft-core CPU (MIPS)
-   **Software**: C, LVGL 9.3.0, FatFs, make
-   **Tooling**: Python (image conversion), Lattice Diamond, ujprog

---

<details>
<summary><strong>Installation guide</strong></summary>

1. Clone F32C

    ```bash
    git clone https://github.com/f32c/f32c
    ```

2. Synthesize F32C onto the ULX3S board using Lattice Diamond 3.9. Flash the generated .bit file to the board.

    ```bash
    ujprog ulx3s_sdram_dv_imp11.bit
    ```

3. Set up the F32C environment and compile GNU tools

    ```bash
    cd f32c/src/compiler
    ./build.sh
    cd /tmp
    cp -R f32c/* /usr/local
    rm -fr f32c
    rm -fr ~/github/gnu
    ```

4. Compile C libraries and set up make

    ```bash
    echo "export MAKEFILES=~/f32c/src/conf/f32c.mk" >> ~/.bashrc
    source ~/.bashrc
    cd ~/f32c/src/lib/src
    make -j 4
    ```

5. Clone LVGL_F32C

    ```bash
    git clone https://github.com/matej-jurisic/lvgl_f32c.git
    ```

6. For further setup, simply run the script located in the project

    ```bash
    ./setup.sh
    ```

7. Add LVGL_F32C to your code

    ```c
    #include "lvgl_f32c.h"

    int main() {
        lv_f32c_init();

        lv_display_t *display = lv_display_create(fb_hdisp, fb_vdisp);
        lv_f32c_register_display(display);

        // Your LVGL code

        while (1)
        {
            lv_f32c_timer_handler();
            lv_f32c_msleep(5);
        }
    }
    ```

8. Compile the code (reconfigure Makefile if necessary)

    ```bash
    make
    ```

9. Flash the generated .bin file to the board

    ```bash
    ujprog -t -e <name>.bin
    ```

</details>

---

Author: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  
Date: 17/06/2025  
License: MIT  
Repository: [github.com/matej-jurisic/lvgl_f32c](https://github.com/matej-jurisic/lvgl_f32c)
