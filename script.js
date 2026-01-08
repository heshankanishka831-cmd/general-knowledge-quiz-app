// ---------- 20 Questions ----------
const questions = [
    {
        question: "What is the capital of Australia?",
        answers: [
            { text: "Sydney", correct: false },
            { text: "Canberra", correct: true },
            { text: "Melbourne", correct: false },
            { text: "Brisbane", correct: false }
        ]
    },
    {
        question: "Who wrote 'The Odyssey'?",
        answers: [
            { text: "Homer", correct: true },
            { text: "Socrates", correct: false },
            { text: "Plato", correct: false },
            { text: "Virgil", correct: false }
        ]
    },
    {
        question: "Which planet is closest to the Sun?",
        answers: [
            { text: "Mercury", correct: true },
            { text: "Venus", correct: false },
            { text: "Earth", correct: false },
            { text: "Mars", correct: false }
        ]
    },
    {
        question: "Who invented the telephone?",
        answers: [
            { text: "Alexander Graham Bell", correct: true },
            { text: "Thomas Edison", correct: false },
            { text: "Nikola Tesla", correct: false },
            { text: "Guglielmo Marconi", correct: false }
        ]
    },
    {
        question: "Which is the largest desert in the world?",
        answers: [
            { text: "Sahara", correct: false },
            { text: "Arabian", correct: false },
            { text: "Antarctic Desert", correct: true },
            { text: "Gobi", correct: false }
        ]
    },
    {
        question: "Which country is known as the Land of Fire and Ice?",
        answers: [
            { text: "Iceland", correct: true },
            { text: "Greenland", correct: false },
            { text: "Norway", correct: false },
            { text: "Finland", correct: false }
        ]
    },
    {
        question: "What is the smallest continent by land area?",
        answers: [
            { text: "Europe", correct: false },
            { text: "Australia", correct: true },
            { text: "Antarctica", correct: false },
            { text: "South America", correct: false }
        ]
    },
    {
        question: "Which gas is most abundant in the Earth's atmosphere?",
        answers: [
            { text: "Oxygen", correct: false },
            { text: "Nitrogen", correct: true },
            { text: "Carbon Dioxide", correct: false },
            { text: "Hydrogen", correct: false }
        ]
    },
    {
        question: "Who painted the ceiling of the Sistine Chapel?",
        answers: [
            { text: "Leonardo da Vinci", correct: false },
            { text: "Michelangelo", correct: true },
            { text: "Raphael", correct: false },
            { text: "Donatello", correct: false }
        ]
    },
    {
        question: "Which country gifted the Statue of Liberty to the USA?",
        answers: [
            { text: "France", correct: true },
            { text: "England", correct: false },
            { text: "Spain", correct: false },
            { text: "Germany", correct: false }
        ]
    },
    {
        question: "Which is the longest river in the world?",
        answers: [
            { text: "Amazon", correct: false },
            { text: "Nile", correct: true },
            { text: "Yangtze", correct: false },
            { text: "Mississippi", correct: false }
        ]
    },
    {
        question: "Which metal has the chemical symbol 'Fe'?",
        answers: [
            { text: "Lead", correct: false },
            { text: "Iron", correct: true },
            { text: "Zinc", correct: false },
            { text: "Copper", correct: false }
        ]
    },
    {
        question: "In which year did World War II end?",
        answers: [
            { text: "1945", correct: true },
            { text: "1939", correct: false },
            { text: "1942", correct: false },
            { text: "1950", correct: false }
        ]
    },
    {
        question: "What is the largest planet in the Solar System?",
        answers: [
            { text: "Saturn", correct: false },
            { text: "Jupiter", correct: true },
            { text: "Neptune", correct: false },
            { text: "Earth", correct: false }
        ]
    },
    {
        question: "Which country is famous for maple syrup?",
        answers: [
            { text: "Canada", correct: true },
            { text: "USA", correct: false },
            { text: "Sweden", correct: false },
            { text: "Norway", correct: false }
        ]
    },
    {
        question: "Who was the first man to travel into space?",
        answers: [
            { text: "Yuri Gagarin", correct: true },
            { text: "Neil Armstrong", correct: false },
            { text: "Buzz Aldrin", correct: false },
            { text: "John Glenn", correct: false }
        ]
    },
    {
        question: "Which element has the chemical symbol 'Au'?",
        answers: [
            { text: "Silver", correct: false },
            { text: "Gold", correct: true },
            { text: "Copper", correct: false },
            { text: "Iron", correct: false }
        ]
    },
    {
        question: "Which country has the largest population in the world?",
        answers: [
            { text: "India", correct: false },
            { text: "China", correct: true },
            { text: "USA", correct: false },
            { text: "Indonesia", correct: false }
        ]
    },
    {
        question: "Which language is most spoken in the world?",
        answers: [
            { text: "English", correct: false },
            { text: "Mandarin Chinese", correct: true },
            { text: "Spanish", correct: false },
            { text: "Hindi", correct: false }
        ]
    },
    {
        question: "What is the tallest mountain in the world?",
        answers: [
            { text: "K2", correct: false },
            { text: "Mount Everest", correct: true },
            { text: "Kangchenjunga", correct: false },
            { text: "Lhotse", correct: false }
        ]
    }
];


// ---------- DOM Elements ----------
const questionElement = document.getElementById('questions');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;

// ---------- Start Quiz ----------
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerText = 'Next';
    nextButton.style.display = 'none';
    showQuestion();
}

// ---------- Show Question ----------
function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if(answer.correct) button.dataset.correct = true;
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

// ---------- Reset Buttons ----------
function resetState() {
    nextButton.style.display = 'none';
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// ---------- Handle Answer Click ----------
function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === 'true';
    if(correct) score++;

    Array.from(answerButtons.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === 'true');
        button.disabled = true;
    });

    nextButton.style.display = 'block';
}

// ---------- Set Button Colors ----------
function setStatusClass(button, correct) {
    button.classList.remove('correct', 'incorrect');
    if(correct) {
        button.classList.add('correct');
    } else {
        button.classList.add('incorrect');
    }
}

// ---------- Next Button ----------
nextButton.addEventListener('click', () => {
    if(currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showScore();
    }
});

// ---------- Show Score ----------
function showScore() {
    resetState();
    questionElement.innerText = `Quiz finished! Your score: ${score} / ${questions.length}`;
    nextButton.innerText = 'Restart Quiz';
    nextButton.style.display = 'block';
    nextButton.removeEventListener('click', restartQuiz);
    nextButton.addEventListener('click', restartQuiz);
}

// ---------- Restart Quiz ----------
function restartQuiz() {
    nextButton.removeEventListener('click', restartQuiz);
    startQuiz();
}

// ---------- Initialize ----------
startQuiz();
