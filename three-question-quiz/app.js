const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

const progressEl = document.getElementById('progress');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const scoreEl = document.getElementById('score');

let index = 0;
let score = 0;
let answered = false;

function setFeedback(text, kind = '') {
  feedbackEl.textContent = text;
  feedbackEl.className = kind;
}

function showFinalScore() {
  scoreEl.textContent = `Final score: ${score} / ${questions.length}`;
  nextBtn.textContent = 'Completed';
  nextBtn.disabled = true;
}

function selectAnswer(choiceIndex, selectedButton) {
  if (answered) {
    return;
  }

  answered = true;
  const current = questions[index];
  const buttons = Array.from(answersEl.children);
  buttons.forEach(btn => {
    btn.disabled = true;
  });

  if (choiceIndex === current.answer) {
    score += 1;
    selectedButton.classList.add('correct');
    setFeedback('Correct!', 'correct');
  } else {
    selectedButton.classList.add('incorrect');
    if (buttons[current.answer]) {
      buttons[current.answer].classList.add('correct');
    }
    setFeedback(`Incorrect. Correct answer: ${current.choices[current.answer]}.`, 'incorrect');
  }

  if (index === questions.length - 1) {
    showFinalScore();
  }
}

function render() {
  const current = questions[index];
  answered = false;

  progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
  questionEl.textContent = current.text;
  setFeedback('');
  answersEl.replaceChildren();
  nextBtn.disabled = false;
  nextBtn.textContent = index < questions.length - 1 ? 'Next' : 'Show Score';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice;
    button.addEventListener('click', () => selectAnswer(choiceIndex, button));
    answersEl.append(button);
  });
}

nextBtn.addEventListener('click', () => {
  if (!answered) {
    setFeedback('Please select an answer first.', 'warning');
    return;
  }

  if (index < questions.length - 1) {
    index += 1;
    render();
  } else {
    showFinalScore();
  }
});

render();
