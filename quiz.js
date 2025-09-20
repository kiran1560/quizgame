// quiz.js

// Quiz questions array (you can add more)
const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Rome"],
    correct: "Paris"
  },
  {
    question: "Which language runs in a browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "2 + 2 equals?",
    options: ["3", "4", "5", "22"],
    correct: "4"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const questionCountEl = document.getElementById("question-count");

function loadQuestion() {
  // Clear previous options
  optionsEl.innerHTML = "";

  // Display question
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;

  // Display options
  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectAnswer(option));
    optionsEl.appendChild(btn);
  });

  // Display question number
  questionCountEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
}

function selectAnswer(selected) {
  if (selected === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    // Store score in localStorage and go to results page
    localStorage.setItem("quizScore", score);
    localStorage.setItem("totalQuestions", quizData.length);
    window.location.href = "results.html";
  }
}

// Load the first question
document.addEventListener("DOMContentLoaded", loadQuestion);
