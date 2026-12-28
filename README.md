# ChatBuddy — Your Friendly Chat Assistant

A modern, responsive AI-style rule-based chatbot website and web app featuring a purple, blue, and white gradient UI, custom 3D robot mascot illustrations, light and dark themes, chat history, typing animations, and a companion Python CLI script — **no paid APIs or API keys required**.

## Features

- **Modern Responsive UI** — Floating pill navigation (`Home`, `Chat`, `Features`, `About`), vibrant hero banner, rounded chat bubbles, smooth animations, and collapsible mobile drawers.
- **Rule-Based Conversation Engine** — Case-insensitive and punctuation-tolerant matching powered by clean functions, loops, and `if / elif / else` logic in both JavaScript (`chatbot.js`) and Python (`chatbuddy.py`).
- **Interactive Chat Dashboard** — Welcome greeting, typing dots animation, message timestamps, suggested quick prompt chips, copy & helpful reply buttons, **Clear Chat**, **Restart Conversation**, **New Chat**, and searchable **Chat History** saved via `localStorage`.
- **Light & Dark Mode** — Smoothly switch between a bright lavender-white theme and a sleek dark purple dashboard.
- **About & Live Code Preview** — Tabbed viewer showcasing both `chatbot.js` and `chatbuddy.py`.

## Supported Core Phrases

| User Input | ChatBuddy Reply |
| --- | --- |
| `Hello` | `Hi! Welcome to ChatBuddy!` |
| `How are you?` | `I'm fine, thanks! How can I help you?` |
| `What is your name?` | `I'm ChatBuddy, your friendly assistant!` |
| `What can you do?` | `I can chat with you and answer basic questions!` |
| `Thank you` | `You're welcome!` |
| `Bye` | `Goodbye! Have a wonderful day!` |

*(Plus friendly bonus replies for greetings by time of day, `time`, `joke`, and a helpful default fallback for unknown messages.)*

## Project Structure

```text
chatbuddy/
├── index.html           # Main website layout & sections
├── styles.css           # Light/dark design system & responsive styles
├── chatbot.js           # Rule-based chatbot engine & UI state logic
├── chatbuddy.py         # Standalone Python console companion
├── assets/
│   ├── hero-mascot.jpg  # Waving 3D hero robot mascot
│   ├── robot-avatar.jpg # Smiling robot avatar & favicon
│   └── robot-about.jpg  # Cloud-sitting robot illustration
├── .gitignore
└── README.md
```

## How to Run

### Web App
Open `index.html` directly in any modern browser — or serve it locally with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Python Console Companion (Optional)
```bash
python chatbuddy.py
```
