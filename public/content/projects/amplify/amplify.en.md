# Amplify

**A concert and club audio system built on Qt Bridges, for The Qt Company.**

---

## My Responsibilities

-   **Product owner**: managing the product backlog and requirements, turning vague requirements into specific ones, and handling communication with the client
-   **Developer on Amp**: working on the Rust amplifier app running on the Raspberry Pi

---

## Overview

Amplify is an audio system for venues with multiple rooms and speaker stages. It has two applications. **Maestro** is a C# desktop app that audio engineers use to search Spotify, build the playlist and control every amplifier in the venue. **Amp** is a Rust app that runs on a Raspberry Pi next to each amplifier and lets engineers tune the sound directly on the amplifier's touch panel.

Both apps are built on **Qt Bridges**, a new Qt project that brings Qt user interfaces to languages like C# and Rust. Amplify served as a real-world test of the bridges for The Qt Company.

<p class="shot"><img src="/content/projects/amplify/maestro.png" alt="Maestro tuning screen"></p>

*Maestro: the connected amps in the sidebar and the tuning screen for one of them, with playback controls at the bottom.*

<p class="shot"><img src="/content/projects/amplify/amp.png" alt="Amp running on the amplifier's display"></p>

*Amp: the levels screen on the amplifier's own display, paired to Maestro.*

---

## Features

-   **Spotify integration**:
    Log in with a Spotify account, search the catalogue and play music straight from Maestro.

-   **Multiple synced amplifiers**:
    Amps are added to Maestro by name and IP address. Music plays on all of them in sync, and Maestro always shows the current playback state, volume and online status of each amp.

-   **Runs on a Raspberry Pi**:
    Amp runs on a Raspberry Pi with a touch display mounted on the amplifier, so engineers can tune the sound right next to the speaker.

---

## From Docker to Our Own Streaming Server

Maestro originally streamed audio to the amps by running the official Snapcast server in Docker. That meant every user needed Docker, and on Windows and macOS Docker runs inside a Linux VM whose clock drifted, which made the audio stutter. Our teammate Dorijan Jančić wrote our own Snapcast-compatible server in C#, so Maestro now streams to the amps by itself, with nothing extra to install.

---

## Technologies / Tools Used

-   **Maestro**: C#, Qt Bridges for C#, QML, SpotifyAPI-NET, gRPC
-   **Amp**: Rust, Qt Bridges for Rust, QML, tokio, tonic (gRPC), snapcast-rs, cpal
-   **Hardware**: Raspberry Pi with a 1480×320 touch display
-   **Process**: Scrum with two-week sprints, GitHub Projects

---

## Client Project

Amplify was built for **The Qt Company** as part of the Distributed Software Development course at FER, by a team of students: Danjel Frrokaj, Dorijan Jančić, Ivan Vjekoslav Rođak, Johannes Ackermann, Macéo Narbonnet, Omar Daniel Bueno Ibañez and me.

The Qt Bridges project manager was our client. We worked together throughout the project through regular meetings, status updates and requirement refinement. Besides building Amplify, we reported multiple issues we found while using the bridges. Qt R&D turned our feedback into a ticket covering issues such as events not reaching QML, QML singletons coming out undefined and problems with running and shipping the app on macOS. Some of the fixes are coming in the next C# Bridge release.

---

Author: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  
Date: 08/12/2026  
