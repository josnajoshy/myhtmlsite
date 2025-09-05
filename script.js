document.getElementById("quizForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const answers = {
    q1: "b", // South Africa
    q2: "d", // Vatican City
    q3: "a", // Bhutan
    q4: "c", // Japan
    q5: "d"  // Japan
  };

  let score = 0;
  let total = Object.keys(answers).length;

  for (let q in answers) {
    let userAnswer = document.querySelector(`input[name="${q}"]:checked`);
    if (userAnswer && userAnswer.value === answers[q]) {
      score++;
    }
  }

  document.getElementById("result").innerText = `You scored ${score}/${total}!`;
});