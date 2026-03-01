# SEAD Academic Lab — Interactive Prototype

A multi-page prototype for **SEAD Academic Lab**, a platform that supports first-generation students using a **jigsaw learning model** with **responsible AI integration**.

## What's included

- **Homepage** — Intro, **Find your group** (interest tracks: Science, Humanities, Arts, Social Sciences), "How it works," and links to tools
- **Home Group Dashboard** — **Interest track** (e.g. Science — Group A), **Request exchange** to another track, member list, and shared summary board
- **Expert Group Workspace** — Reading section, guiding questions, and AI clarification tool
- **AI Assistant modal** — Structured prompts and academic integrity warnings (opens from Expert Group)
- **Source Credibility Checker** — URL/description input and credibility checklist
- **Reflection** — Belonging and confidence survey

## Design

- Soft neutral palette (off-whites, sage green, warm grays)
- Clear typography (Lora for headings, Source Sans 3 for body)
- Responsive layout; works on desktop and mobile

## How to run

1. Open the project folder in your editor or file explorer.
2. Serve the folder with any static server, or open `index.html` in a browser.
   - **Option A:** From the project folder run: `npx serve .`  
     Then go to the URL shown (e.g. http://localhost:3000).
   - **Option B:** Open `index.html` directly (some nav or links may behave differently without a server).

## File structure

```
sead-jigsaw-prototype/
├── index.html              # Homepage
├── home-group.html         # Home Group Dashboard
├── expert-group.html       # Expert Group Workspace (+ AI modal)
├── credibility-checker.html # Source Credibility Checker
├── reflection.html         # Reflection survey
├── demo-slide.html         # Single demo slide for presentations
├── walkthrough-script.md   # Walkthrough script (Say/Do)
├── walkthrough-script-word.html  # Word-friendly version (open in Word, Save As .docx)
├── docs/
│   └── interest-groups-plan.md   # Plan: interest-based grouping & exchange
├── styles/
│   └── main.css            # Shared styles
├── js/
│   └── app.js              # Shared nav / light behavior
└── README.md
```

## Notes

- This is a **prototype**: no backend, no real AI, no persistence. Buttons and forms show placeholder behavior.
- The AI Assistant shows a sample response; the Credibility Checker returns a fixed checklist.
- Reflection survey "Submit" hides the form and shows a thank-you message.
