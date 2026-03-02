# SEAD Academic Lab — Brief Summary

**SEAD Academic Lab** is an interactive web prototype that supports **first-generation students** using a **jigsaw learning model** with **responsible AI integration**. The platform is designed for a modern academic look: soft neutral colors, clear typography, and responsive layout.

---

## Pages & Features

| Page | Purpose |
|------|--------|
| **Homepage** | Welcome and overview; **Find your group** (interest tracks: Science, Humanities, Arts, Social Sciences); “How it works” (3 steps); links to AI Assistant and Credibility Checker. |
| **Home Group Dashboard** | Shows the student’s **interest track** (e.g. Science — Group A), **Request exchange** to another track (modal), **member list** with expert roles, and a **shared summary board** where the group posts expert summaries. |
| **Expert Group Workspace** | **Assigned reading** (e.g. key concepts), **guiding questions** with a notes area, and an **Open AI Assistant** button that opens the clarification modal. |
| **AI Assistant (modal)** | **Academic integrity** notice at the top; **structured prompts** (e.g. explain a term, rephrase in your own words); custom question box and “Ask AI”; prototype shows a placeholder response. |
| **Source Credibility Checker** | User enters a **URL** and/or **description**; the tool **detects source type** (e.g. .edu, .gov, .org, JSTOR, Wikipedia, news, blog) and returns a **tailored checklist** (Authority, Purpose, Accuracy, Relevance) and **next-step verdict** for that type. |
| **Group Essays** | Each group **uploads** their finished mini-essay; **visible to all groups**. **Peer-grade** other groups’ essays (1–5 rating + optional feedback); see average rating per essay. |
| **Reflection** | **Belonging** and **confidence** survey (5-point scale) plus optional free text; submit shows a thank-you message. |

---

## Interest-Based Grouping & Exchange

- Students choose an **interest track** on the homepage (Science, Humanities, Arts, Social Sciences) and are placed in a home group within that track.
- From the Home Group page they can **request an exchange** to a different track (modal: current track, target track, optional reason); in the prototype the switch is reflected in the UI; in a full app an instructor would approve.

---

## Design & Tech

- **Design:** Soft neutrals (cream, sage green, warm grays), Lora + Source Sans 3, cards and clear hierarchy.
- **Tech:** Static HTML/CSS/JS; no backend; track and choices use `localStorage` for demo flow. Run with `npx serve .` or open `index.html` in a browser.

---

## One-Line Summary

SEAD Academic Lab is a multi-page prototype where first-generation students join interest-based home groups, work in expert groups with an AI clarification tool, check source credibility with type-specific guidance, and complete a belonging and confidence reflection—all within a single, responsive academic-style site.
