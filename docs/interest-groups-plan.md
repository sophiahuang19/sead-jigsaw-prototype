# Interest-based grouping & exchange — plan

## Overview

Students are placed into **interest-based tracks** (e.g. Science, Humanities, Arts, Social Sciences). Within each track, they are in a **home group** for the jigsaw activity. They can **request an exchange** to another track if they want to explore a different interest or balance groups.

---

## 1. Interest tracks (categories)

| Track        | Examples / focus |
|-------------|-------------------|
| **Science** | Biology, chemistry, physics, math, environmental science |
| **Humanities** | History, literature, philosophy, languages, classics |
| **Arts**    | Visual arts, music, theater, design, media |
| **Social Sciences** | Sociology, psychology, economics, political science |

- **Interdisciplinary** can be an optional fifth choice for students who want mixed content (or we keep it to four for simpler balancing).

---

## 2. Flow

1. **Choose interest** (on homepage or a “Find your group” page)  
   - Student selects one track.  
   - They are assigned to a **home group within that track** (e.g. “Science — Group A”).  
   - In a full system: assignment could be automatic (balance group sizes) or instructor-managed.

2. **Home group**  
   - Same as now: small jigsaw team (e.g. 4–5 people) from the same track.  
   - Each member has an expert segment; they meet in expert groups by segment, then return to teach their home group.

3. **Exchange**  
   - Student can **request to move to another track** (e.g. from Science to Humanities).  
   - Reason optional; in a real app, instructor approves or system auto-approves if space allows.  
   - Prototype: show “Request exchange” → choose target track + optional reason → “Request submitted.”

---

## 3. What we’re building in the prototype

- **Homepage**: “Find your group” — click a track (Science, Humanities, Arts, Social Sciences) → save choice (e.g. in `localStorage`) and go to Home Group.
- **Home Group**:  
  - Show current track and group name (e.g. “Science — Group A”).  
  - Member list and summary board stay; we can label members by the same track.  
  - **Request exchange**: button or link that opens a small form (target track + optional reason); submit shows “Request received.”
- **Exchange**: Optional separate page, or a modal on Home Group. For the prototype, a modal is enough.

---

## 4. Open to exchange

- “Open to exchange” can mean: **any student can request to switch track**, and we surface that clearly in the UI (e.g. “Thinking about another track? Request an exchange.”).  
- In a full product we could add:  
  - “I’m open to being swapped” (flag so instructors can move you if someone from another track wants in).  
  - Or simply: exchange is always available by request; no extra flag for the prototype.

---

## 5. Summary

- **Group by interest** → Science, Humanities, Arts, Social Sciences (and optionally Interdisciplinary).  
- **Home groups** live inside each track.  
- **Exchange** → request to change track; prototype shows the flow; real app would add approval/balance logic.
