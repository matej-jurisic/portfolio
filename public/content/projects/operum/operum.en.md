# Operum  

**A personal and collaborative data tracking app.**  

[![GitHub Repo](https://img.shields.io/badge/GitHub-Operum-blue?logo=github)](https://github.com/matej-jurisic/Operum)  

---

## Live App

[operum.app](https://operum.app)

## Overview  

Operum replaces the spreadsheets you'd normally use to track things. You define what data to track, then build the views and charts you want on top of it. Trackers can be kept private or shared with other users.

<p class="shot"><img src="/content/projects/operum/dashboard.png" alt="Operum dashboard"></p>

*A dashboard combining several trackers: stat cards with trends, a line chart, spending by category and progress towards goals.*

---

## Features  

-   **Custom trackers**:  
    A tracker is any collection of data: a reading list, a workout log, a bug database. You define its fields, and fields can be calculated from a formula like `{End} - {Start}`, have default values, or link to entries in another tracker.

<p class="shot"><img src="/content/projects/operum/tracker.png" alt="Tracker entries"></p>

*A tracker's entries, with tabs for its fields, views, constants and shared users.*

-   **Dashboards & views**:  
    Saved views filter and sort a tracker's data, with dynamic dates like "today" or "end of year" so they stay current. Dashboards are drag-and-drop grids of charts, tables, filters and quick-add buttons, with separate desktop and mobile layouts.

-   **Analytics**:  
    Line, bar, scatter, donut, calendar and goal-progress charts are computed on demand, across one or more trackers. Explore is a scratchpad for one-off calculations, and any result can be pinned to a dashboard.

<p class="shot"><img src="/content/projects/operum/explore.png" alt="Explore"></p>

*Explore: a one-off correlation between two trackers, ready to be added to a dashboard.*

-   **Integrations**:  
    Data is imported automatically from intervals.icu and Firefly III. Re-syncing never creates duplicates, and credentials are encrypted at rest.

-   **Sharing & notifications**:  
    Trackers can be shared with separate permissions for editing data and editing structure. Alert rules send push notifications when a condition starts matching.

---

## Technologies / Tools Used  

-   **Backend**: .NET 9, ASP.NET Core, Entity Framework Core, PostgreSQL  
-   **Frontend**: React 19, TypeScript, Vite, Mantine, MobX  
-   **Infrastructure**: Docker, Nginx, Prometheus, Grafana

---

Author: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  

Date: 15/09/2025  
License: MIT  
Repository: [github.com/matej-jurisic/Operum](https://github.com/matej-jurisic/Operum)  
