# Loom

**A brain space for goals, deadlines and motivation.**  

[![GitHub Repo](https://img.shields.io/badge/GitHub-loom-blue?logo=github)](https://github.com/matej-jurisic/loom)  

---

## Overview  

Loom is a planner built around three primitives: **Goals**, **Activities** and **Occurrences**. Its defining rule is that it never asks you to log your life. There is no scheduling engine and no stat that divides by the length of a day, so sleep, work and commuting never need to be entered and nothing computes a wrong answer when data is missing. The calendar is a visualisation and a fast way to add things, not a planner.

<img src="/content/projects/loom/daily_plan.png" alt="Loom daily plan" style="max-width: 480px">

*The daily plan: today's timeline, upcoming deadlines and unscheduled tasks.*

---

## Features  

-   **Activities & occurrences**:  
    An activity is something you do repeatedly, with an optional goal, category and subtask checklist. Each time you plan or do it is an occurrence, which can be unscheduled, planned, due by a deadline or span a time window.

-   **Goals**:  
    Milestone goals track weighted checkpoints with a progress ring, and ongoing goals show a 280-day heatmap of completed activity. A hard limit on how many goals can be in focus at once keeps priorities honest.

-   **Daily plan & calendar**:  
    A daily agenda for what matters today, plus day, 3-day and week calendar views for quickly adding things.

-   **Days that match your life**:  
    Days follow your timezone and a configurable day boundary, so something logged at 02:30 can still count as the previous day.

-   **Web and Android**:  
    The same React app runs in the browser and as a native Android app through Capacitor.

<img src="/content/projects/loom/goals.png" alt="Goals with a 280-day heatmap" style="max-width: 480px">

*Goals grouped by status, with the heatmap of an ongoing goal.*

![Week calendar](/content/projects/loom/calendar.png)

*The week view, with upcoming deadlines along the top.*

---

## Technologies / Tools Used  

-   **Backend**: .NET 10, ASP.NET Core minimal APIs, Entity Framework Core, SQLite  
-   **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, TanStack Query  
-   **Mobile**: Capacitor (Android)  
-   **Testing**: xUnit unit and integration tests  
-   **Infrastructure**: Docker

---

Author: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  

Date: 04/08/2026  
Repository: [github.com/matej-jurisic/loom](https://github.com/matej-jurisic/loom)  
