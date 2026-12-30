# Dead Drop

**A murder-mystery party game played with phones, a TV and the rooms of a real house.**  

---

## Overview  

Dead Drop runs a roleplay mystery for 3 to 10 players over 75 to 180 minutes. Everyone plays a character with a secret and a goal, and the house's own rooms become the story's locations. Players search the rooms, question characters played by the app, trade evidence and finally vote on who did it.

The scenarios are written by Claude and checked by a validator, and the solution stays hidden from the host too, so **the host can play along with everyone else**.

<p class="shot"><img src="/content/projects/deaddrop/tv.png" alt="The TV during act two: a floor plan of the house and a list of rumours"></p>

*The TV during an act: the house as story locations, the crime scene, a room that is still sealed and the rumours going around.*

---

## Features  

-   **Three kinds of screen**:  
    The TV is the evening paper that everyone reads. Each phone is a private case file, with the player's character, their secret and a journal of everything they've found. The host page moves the night forward without giving anything away.

<p class="shot"><img src="/content/projects/deaddrop/phone.png" alt="Three phone screens: a character, the journal and questioning a witness"></p>

*On the phone: your character, the journal and questioning a witness.*

-   **Physical evidence**:  
    Doors, portraits and papers carry QR codes. Whoever holds a piece of paper can scan it, so handing it over hands over the clue. Keys open locked rooms, and safes need a code found elsewhere in the house.

-   **The lab and the printer**:  
    Found something suspicious? Scan it, then scan the lab's code, and the result comes out of a real printer at the next break. The whole house shares one lab request per act, so players have to decide what is worth testing. Letters and other documents arrive the same way: the TV calls one player at a time to the printer, and only they get to read the page, unless they choose to share it.

-   **A different game each time**:  
    Eight archetypes each have their own order of acts, votes, trials and other phases. The engine only knows generic building blocks, so a new kind of mystery is mostly a new YAML file. A new scenario can't repeat the recent ones.

-   **Scenario validation**:  
    Every scenario is checked before it can be played. For example, it has to be solvable in the last act but not earlier, and every key clue needs two ways to reach it.

-   **Bots and AI playtests**:  
    Bots can play a whole game to test the engine. In a playtest, Claude plays every character, each with a different style such as a gossip, a skimmer or a detective, and the run ends in a report of bugs and design flaws.

-   **English and Croatian**:  
    The screens follow the language the scenario is written in.

---

## Technologies / Tools Used  

-   **Backend**: Python, FastAPI, Pydantic, SQLite  
-   **Frontend**: HTML, CSS and JavaScript without a framework  
-   **Scenarios**: YAML, written and playtested with Claude  
-   **Printing**: QR cards and documents as PDFs, sent to a network printer over IPP  
-   **Testing**: pytest, including full games played by bots  
-   **Infrastructure**: Docker

---

Author: _Matej Jurišić_  
Email: [mjurisic812@gmail.com](mailto:mjurisic812@gmail.com)  

Date: 30/12/2026  
