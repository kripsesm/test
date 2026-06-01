const questions = [
  { text: "1. Сколько будет 2 + 3?",   answers: ["4", "5", "6"],   correct: 1 },
  { text: "2. Сколько будет 10 - 7?",  answers: ["3", "2", "5"],   correct: 0 },
  { text: "3. Сколько будет 4 × 2?",   answers: ["6", "8", "10"],  correct: 1 },
  { text: "4. Сколько будет 12 ÷ 3?",  answers: ["4", "3", "6"],   correct: 0 },
  { text: "5. Корень из 25?",           answers: ["4", "5", "6"],   correct: 1 },
  { text: "6. Сколько будет 9 + 1?",   answers: ["10", "11", "9"], correct: 0 },
  { text: "7. Сколько будет 7 × 3?",   answers: ["18", "21", "24"],correct: 1 },
  { text: "8. Сколько будет 15 - 5?",  answers: ["10", "9", "8"],  correct: 0 },
  { text: "9. Сколько будет 6 × 6?",   answers: ["30", "36", "42"],correct: 1 },
  { text: "10. Сколько будет 20 ÷ 4?", answers: ["4", "5", "6"],   correct: 1 }
];

let current = 0;
let score = 0;


function showQuestion() {
  const q = questions[current];

  document.getElementById("question-text").textContent = q.text;
  document.getElementById("progress-text").textContent = (current + 1) + " / " + questions.length;
  document.getElementById("bar").value = current;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach(function(text, index) {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = text;
    btn.onclick = function() { checkAnswer(index); };
    answersDiv.appendChild(btn);
  });

  document.getElementById("next-btn").style.display = "none";
  document.getElementById("result-btn").style.display = "none";
}

function checkAnswer(index) {
  const q = questions[current];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach(function(btn) { btn.disabled = true; });


  buttons[q.correct].classList.add("correct");
  if (index !== q.correct) {
    buttons[index].classList.add("wrong");
  } else {
    score++;
  }

  if (current < questions.length - 1) {
    document.getElementById("next-btn").style.display = "block";
  } else {
    document.getElementById("result-btn").style.display = "block";
  }
}

function nextQuestion() {
  current++;
  showQuestion();
}

function showResult() {
  document.getElementById("bar").value = questions.length;
  document.getElementById("quiz-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";

  let cat = "";
  if (score === 10)       cat = "😻";
  else if (score >= 7)    cat = "😺";
  else if (score >= 4)    cat = "🐱";
  else                    cat = "😿";

  document.getElementById("cat").textContent = cat;
  document.getElementById("result-text").textContent = "Верно " + score + " из 10";
}


function restart() {
  current = 0;
  score = 0;
  document.getElementById("quiz-screen").style.display = "block";
  document.getElementById("result-screen").style.display = "none";
  showQuestion();
}


showQuestion();
