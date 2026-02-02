const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const currentQuestion = document.getElementById('current-question');
const totalQuestion = document.getElementById('total-question');
const scoreText = document.getElementById('score');
const answerContainer = document.getElementById('answer-container');
const progressBar = document.getElementById('progress');
const finalScoreText = document.getElementById('final-score');
const maxScoreText = document.getElementById('max-score');
const restartBtn = document.getElementById('restart-btn');
const resultMessage = document.getElementById('result-message');


const quizQuestions = [
  // 🔵 HTML QUESTIONS
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<url>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to insert an image?",
    answers: [
      { text: "<image>", correct: false },
      { text: "<img>", correct: true },
      { text: "<pic>", correct: false },
      { text: "<src>", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    answers: [
      { text: "<h6>", correct: false },
      { text: "<head>", correct: false },
      { text: "<heading>", correct: false },
      { text: "<h1>", correct: true }
    ]
  },
  {
    question: "Which HTML attribute is used to apply inline CSS?",
    answers: [
      { text: "class", correct: false },
      { text: "id", correct: false },
      { text: "style", correct: true },
      { text: "css", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create an ordered list?",
    answers: [
      { text: "<ul>", correct: false },
      { text: "<list>", correct: false },
      { text: "<ol>", correct: true },
      { text: "<li>", correct: false }
    ]
  },

  // 🟡 JAVASCRIPT QUESTIONS
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    answers: [
      { text: "int", correct: false },
      { text: "var", correct: false },
      { text: "let", correct: true },
      { text: "define", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
      { text: "<!-- -->", correct: false },
      { text: "/* */", correct: false },
      { text: "//", correct: true },
      { text: "#", correct: false }
    ]
  },
  {
    question: "Which method is used to print output in the browser console?",
    answers: [
      { text: "print()", correct: false },
      { text: "log()", correct: false },
      { text: "console.log()", correct: true },
      { text: "display()", correct: false }
    ]
  },
  {
    question: "Which operator checks both value and type in JavaScript?",
    answers: [
      { text: "==", correct: false },
      { text: "=", correct: false },
      { text: "===", correct: true },
      { text: "!=", correct: false }
    ]
  },
  {
    question: "JavaScript is a ___ language?",
    answers: [
      { text: "Markup", correct: false },
      { text: "Styling", correct: false },
      { text: "Programming", correct: true },
      { text: "Database", correct: false }
    ]
  }
];
let currentQuestionIndex = 0;
let score = 0;
let answersLocked = false;
totalQuestion.textContent = quizQuestions.length;// Set total questions on load
maxScoreText.textContent = quizQuestions.length;// Set max score on load

// event listeners
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

// functions    


function startQuiz() {
  // console.log("Quiz started");
  currentQuestionIndex = 0;
  score = 0;
  answersLocked = false;
  scoreText.textContent = score;
  currentQuestion.textContent = currentQuestionIndex + 1;
  progressBar.style.width = '0%';
  startScreen.classList.remove('active');
  quizScreen.classList.add('active');
  resultScreen.classList.remove('active');
  showQuestion();
}

function showQuestion() {
  // console.log("show question");
  answersLocked = false;
  const currentQuestionData = quizQuestions[currentQuestionIndex];
  currentQuestion.textContent = currentQuestionIndex  + 1;
  const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + '%';
  questionText.textContent = currentQuestionData.question;

  answerContainer.innerHTML = '';

  currentQuestionData.answers.forEach(answer => {
    const button = document.createElement('button');
    button.classList.add('answer-btn');
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    button.addEventListener('click', selectAnswer);
    answerContainer.appendChild(button);
  })
}

function selectAnswer(e){
  if(answersLocked) return;
  answersLocked = true;
  const selectedBtn = e.target;
  const isCorrect=selectedBtn.dataset.correct === "true";
  Array.from(answerContainer.children).forEach(button => {
    if(button.dataset.correct === "true"){
      button.classList.add('correct');
      
    } else if(button === selectedBtn) {
      button.classList.add('incorrect');
    }
  
});
if(isCorrect){
  score++;
  scoreText.textContent = score;
}

setTimeout(() => {
  if(currentQuestionIndex<quizQuestions.length-1){
    currentQuestionIndex++;
    showQuestion();
  }else{
    // show result screen
    quizScreen.classList.remove('active')
    resultScreen.classList.add('active');
    finalScoreText.textContent = score;
    const percentage = (score / quizQuestions.length) * 100;
    if(percentage === 100){
      resultMessage.textContent = "Perfect score! You're a quiz master!";
    } else if(percentage >= 80){
      resultMessage.textContent = "Good work! You know your stuff.";
    } else if(percentage >= 60){
      resultMessage.textContent = "Good effort! keep learing!";
    } else if(percentage >= 40){
      resultMessage.textContent = "Not bad, but you can do better!";
    }else{
      resultMessage.textContent = "Better luck next time!";
    } 
  }
  
}, 1000);




}


function restartQuiz(){
  resultScreen.classList.remove('active');
  startQuiz()

}


