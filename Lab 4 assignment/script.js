// ES6+ JavaScript Quiz Game 🎮
// Modernized syntax + new questions

const questions = [
    { q: "What year was JavaScript created?", a: "1995" },
    { q: "Who founded Microsoft? (First + Last)", a: "bill gates" },
    { q: "What is the largest mammal on Earth?", a: "blue whale" },
    { q: "What does 'HTML' stand for?", a: "hypertext markup language" },
    { q: "What is the chemical symbol for Gold?", a: "au" }
];

const runQuiz = () => {
    let score = 0;

    for (const { q, a } of questions) {

        let userAnswer = prompt(q);

        if (userAnswer === null) {
            alert("Quiz exited. Come back anytime! 😊");
            return;
        }

        userAnswer = userAnswer.trim().toLowerCase();

        if (userAnswer === a) {
            score++;
            alert("Correct! 🎉");
        } else {
            alert(`Incorrect ❌\nCorrect answer: ${a}`);
        }
    }

    alert(`Quiz finished! 🏁\nYour Score: ${score}/${questions.length}`);
};

runQuiz();
