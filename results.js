// results.js

document.addEventListener("DOMContentLoaded", () => {
  const scoreEl = document.getElementById("score");
  const restartBtn = document.getElementById("restart-btn");

  // Get score from localStorage
  const score = localStorage.getItem("quizScore") || 0;
  const total = localStorage.getItem("totalQuestions") || 0;

  // Display score
  scoreEl.textContent = `You scored ${score} out of ${total}`;

  // Restart quiz
  restartBtn.addEventListener("click", () => {
    // Reset quiz score and go back to start page
    localStorage.removeItem("quizScore");
    localStorage.removeItem("totalQuestions");
    window.location.href = "index.html";
  });
});
