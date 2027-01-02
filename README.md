# General Knowledge Quiz Web Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A lightweight, interactive 20-question General Knowledge Quiz web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Problem Statement & Objectives](#problem-statement--objectives)
- [Main Features](#main-features)
- [Technology Stack](#technology-stack)
- [Software Architecture](#software-architecture)
- [Quiz Workflow](#quiz-workflow)
- [Project Folder Structure](#project-folder-structure)
- [Installation & Setup](#installation--setup)
- [Running Locally](#running-locally)
- [Testing](#testing)
- [Screenshots & Demo](#screenshots--demo)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Author & Repository](#author--repository)

---

## Project Overview
This frontend application presents users with 20 multiple-choice general knowledge questions, validates answers in real time with visual feedback, tracks the cumulative score, and provides a one-click replay option.

## Problem Statement & Objectives
- **Problem:** Build a clean, zero-dependency interactive quiz experience using pure DOM manipulation.
- **Objectives:**
  - Present 20 curated general knowledge questions sequentially.
  - Provide immediate visual feedback for correct and incorrect selections.
  - Display final score results and allow seamless quiz restart.

## Main Features
- **20-Question Dataset:** Covers geography, science, history, and literature.
- **Instant Answer Validation:** Highlights selected answers (correct/incorrect) and locks further selection for the current question.
- **Score Calculation:** Tracks score across all 20 questions and displays the final result.
- **Play Again:** Resets quiz state to start a new round.

## Technology Stack
| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 |
| Logic | Vanilla JavaScript (DOM Manipulation) |

## Software Architecture
```mermaid
flowchart TD
    A[index.html - Quiz Container] --> B[style.css - Card & Button States]
    A --> C[script.js - 20 Questions & State Machine]
    C -->|Updates DOM| A
```

## Quiz Workflow
```mermaid
flowchart LR
    S[Start Quiz] --> Q[Display Question i of 20]
    Q --> A[User Selects Answer]
    A --> V[Highlight Correct/Incorrect & Update Score]
    V -->|Next| C{More Questions?}
    C -->|Yes| Q
    C -->|No| R[Show Final Score & Play Again]
```

## Project Folder Structure
```text
general-knowledge-quiz-app/
├── index.html          # Main quiz HTML structure
├── script.js           # 20-question dataset and quiz logic
├── style.css           # Quiz card and button state styling
└── README.md           # Project documentation
```

## Installation & Setup
```bash
git clone https://github.com/heshankanishka831-cmd/general-knowledge-quiz-app.git
cd general-knowledge-quiz-app
```

## Running Locally
Open `index.html` directly in any modern web browser, or serve locally:
```bash
npx serve .
```

## Testing
No automated test suite is configured. Verified manually in the browser.

## Screenshots & Demo
- **Live Demo:** https://my-project-03-eta.vercel.app/

## Security Considerations
- Purely client-side static application with no backend, cookies, or sensitive data.

## Future Improvements
- Add question categories and difficulty levels.
- Add a per-question countdown timer.
- Persist high scores in `localStorage`.

## Author & Repository
- **Author:** Heshan Kanishka Menikge
- **GitHub:** https://github.com/heshankanishka831-cmd/general-knowledge-quiz-app
