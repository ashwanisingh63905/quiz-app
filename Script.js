let timer;
let timeLeft = 60;
let skipped = 0;

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: "CSS"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Django", "Vue"],
    answer: "Django"
  },
  {
    question: "Which tag is used for inserting a line break in HTML?",
    options: ["<break>", "<br>", "<lb>", "<b>"],
    answer: "<br>"
  },
  {
    question: "Which operator is used to assign a value in JavaScript?",
    options: ["*", "=", "==", "==="],
    answer: "="
  },
  {
    question: "Inside which HTML element do we put JavaScript code?",
    options: ["<javascript>", "<script>", "<js>", "<code>"],
    answer: "<script>"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets",
      "Cascading Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    answer: "Netscape"
  },
  {
    question: "Which one is a backend programming language?",
    options: ["HTML", "CSS", "Python", "React"],
    answer: "Python"
  }
];

let currentIndex = 0;
let score = 0;

function showQuestion() {
  document.getElementById("progress").textContent =
    `Question ${currentIndex + 1} of ${questions.length}`;

  document.getElementById("question").textContent =
    questions[currentIndex].question;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  questions[currentIndex].options.forEach(option => {
    const label = document.createElement("label");
    label.classList.add("option-label");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = option;

    input.addEventListener("change", () => {
      stopTimer();
      checkAnswer(option);
    });

    label.appendChild(input);
    label.appendChild(document.createTextNode(" " + option));
    optionsContainer.appendChild(label);
  });

  stopTimer();     // 🛑 Prevent stacking intervals
  startTimer();    // ⏱️ Restart timer
}

function checkAnswer(selectedOption) {
  const correct = questions[currentIndex].answer;
  if (selectedOption === correct) {
    score++;
  } else if (selectedOption === "") {
    skipped++;
  }

  currentIndex++;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  stopTimer();

  const totalQuestions = questions.length;
  const correctAnswers = score;
  const incorrectAnswers = totalQuestions - correctAnswers - skipped;

  const container = document.querySelector(".quiz-container");
  container.innerHTML = `
    <h2>Quiz Completed</h2>
    <p>Your Score: ${correctAnswers}/${totalQuestions}</p>
    
    <div style="max-width: 60%; margin: 0 auto;">
      <canvas id="resultChart"></canvas>
    </div>

    <button class="restart-btn" onclick="restartQuiz()">🔁 Restart Quiz</button>
  `;

  const ctx = document.getElementById('resultChart').getContext('2d');
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Correct', 'Incorrect', 'Skipped'],
      datasets: [{
        data: [correctAnswers, incorrectAnswers, skipped],
        backgroundColor: ['#4caf50', '#f44336', '#ffc107'],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
        title: {
          display: true,
          text: 'Quiz Summary'
        }
      }
    }
  });
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  skipped = 0;
  stopTimer();
  showQuestion();
}

function startTimer() {
  timeLeft = 60;
  document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timer);
      checkAnswer(""); // treat as skipped
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
}

// Start the quiz initially
showQuestion();
