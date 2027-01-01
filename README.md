# General Knowledge Quiz Web Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 1. Project Overview
A lightweight, interactive General Knowledge Quiz web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## 2. Project Description
This frontend application presents users with 20 multiple-choice general knowledge questions, provides immediate visual feedback on answer selection, tracks the user's score, and allows replaying the quiz at the end.

## 3. Main Objectives
- Build an interactive quiz interface using pure DOM manipulation without external frameworks.
- Provide instant feedback for correct and incorrect answers.
- Track and display the final score with a quick replay option.

## 4. Key Features
- **20 General Knowledge Questions:** Covers geography, science, history, and literature.
- **Instant Answer Validation:** Highlights selected correct/incorrect answers and disables further clicks for the current question.
- **Score Tracking:** Calculates and displays the final score out of 20.
- **Play Again:** Resets state to restart the quiz seamlessly.

## 5. Technologies Used
| Category | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 |
| Logic | Vanilla JavaScript (DOM manipulation) |

## 6. System Architecture
```
index.html (Quiz UI container)
   ├── style.css (Card layout, button states, responsive styles)
   └── script.js (20-question dataset, state machine, score calculation)
```

## 7. Project Folder Structure
```text
My-Project-3/
├── index.html          # Main quiz HTML structure
├── script.js           # Quiz questions and interactive logic
├── style.css           # Styling for quiz card and answer states
└── README.md           # Project documentation
```

## 8. Installation Instructions
```bash
git clone https://github.com/heshankanishka831-cmd/My-Project-3.git
cd My-Project-3
```

## 9. Configuration and Environment Setup
No configuration or environment variables are required.

## 10. Database Setup
Not applicable (client-side static application).

## 11. How to Run the Project
Open `index.html` directly in any modern web browser, or serve locally:
```bash
npx serve .
```

## 12. API Documentation
Not applicable (questions are stored locally in `script.js`).

## 13. Screenshots / Demo Section
- **Live Demo:** https://my-project-03-eta.vercel.app/

## 14. Testing Information
No automated test suite is configured. Verified manually in the browser.

## 15. Future Improvements
- Add question categories and difficulty levels.
- Add a countdown timer per question.
- Fetch dynamic questions from an external trivia API (e.g., Open Trivia DB).

## 16. Author Information
- **Name:** Heshan Kanishka Menikge
- **GitHub:** [heshankanishka831-cmd](https://github.com/heshankanishka831-cmd)

## 17. GitHub Repository Link
https://github.com/heshankanishka831-cmd/My-Project-3
