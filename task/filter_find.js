const questions = [
  { id: 1, correctOption: "A" },
  { id: 2, correctOption: "C" },
  { id: 3, correctOption: "B" },
  { id: 4, correctOption: "D" }
];

const answers = [
  { id: 1, selectedOption: "A" },
  { id: 2, selectedOption: "B" },
  { id: 3, selectedOption: "B" },
  { id: 4, selectedOption: "A" }
];

function calculateQuizScore(questions, answers) {
  let score = 0;
  const wrongQuestionIds = [];

  for (const question of questions) {
    const studentAnswer = answers.find(
      answer => answer.id === question.id
    );

    if (
      studentAnswer &&
      studentAnswer.selectedOption === question.correctOption
    ) {
      score++;
    } 
    else {
      wrongQuestionIds.push(question.id);
    }
  }

  return {
    score,
    wrongQuestionIds
  };
}
console.log(calculateQuizScore(questions, answers));