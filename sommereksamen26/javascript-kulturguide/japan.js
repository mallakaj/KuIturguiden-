// array af spørgsmål og svarmuligheder
// rigtige og forkerte svarmuligheder
// quiz lavet udfra youtube tutorial fra "Greatstack" - "how to make a quiz app using javascript..."
const question = [
  {
    question: "Hvordan siger man hej til nye mennesker i Japan?",
    answers: [
      { text: "Man giver hånden", correct: false },
      { text: "Man bukker let hoved", correct: true },
      { text: "Man giver et kram", correct: false },
      { text: "Man dabber dem op", correct: false },
    ],
  },
  {
    question: "Hvad bør man undgå når man går på gaden?",
    answers: [
      { text: "Spise mad", correct: true },
      { text: "Tag billeder", correct: false },
      { text: "Løbe", correct: false },
      { text: "Filme sig selv", correct: false },
    ],
  },
  {
    question: "Hvad skal man huske når man går ind i et tempel?",
    answers: [
      { text: "Ikke noget", correct: false },
      { text: "Tag et billede", correct: false },
      { text: "Sige noget specielt", correct: false },
      { text: "Man skal tage sine sko af", correct: true },
    ],
  },

  {
    question: "Hvad kan man få en bøde for på gaden i Japan?",
    answers: [
      { text: "Hvis man ryger på gaden", correct: true },
      { text: "Hvis man spiser og drikker på gaden", correct: false },
      { text: "Hvis man tygger tyggegummi på gaden", correct: false },
      { text: "Hvis man hører musik", correct: false },
    ],
  },

  {
    question: "Hvad er ikke et kutyme i Japan?",
    answers: [
      {
        text: "At tag sine sko af før man går ind i restauranter eller andres hjem",
        correct: false,
      },
      { text: "At være stille i offentlig transport", correct: false },
      { text: "At man bukker når man hilser", correct: false },
      { text: "At give drikkepenge", correct: true },
    ],
  },
];

// konstatere questionsElement ved at hente elementet via id
const questionElement = document.getElementById("question");
// konstatere answerButtons ved at hente elementet via id
const answerButtons = document.getElementById("answer-buttons");
// konstatere nextButton ved at hente elementet via id
const nextButton = document.getElementById("next-btn");

const startButton = document.getElementById("startbtn");
const quizBox = document.querySelector(".quiz");

// starter på det første spørgsmål
let currentQuestionIndex = 0;
// starter på 0 point
let score = 0;

// når man trykker på start knappen så starter quizzen
startButton.addEventListener("click", startQuiz);

function startQuiz() {
  // startquiz knappen bliver skjult
  startButton.classList.add("hide");

  quizBox.style.display = "block";

  // den starter på det første spørgsmål
  // man starter med 0 point
  currentQuestionIndex = 0;
  score = 0;
  // når man har svaret kommer en næste knap og den går vidre til næste spørgsmål
  nextButton.innerHTML = "Næste";
  showQuestion();
}

function showQuestion() {
  // fjerner gamle svarknapper
  resetState();
  // henter det næste spørgsmål
  let currentQuestion = question[currentQuestionIndex];
  // + 1 fordi arrayet starter på 0
  let questionNo = currentQuestionIndex + 1;
  // indsætter spørgsmålsnummer og spørgsmålsteksten
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  // går igennem svarmulighederne til spørgsmålet
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    // sætter knappens tekst til svarmuligheden
    button.innerHTML = answer.text;
    // tilføjer btn
    button.classList.add("btn");
    answerButtons.appendChild(button);
    // hvis svaret er rigtigt
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  // nulstiller quizen ved at fjerne næste knappen
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  // finder den knap der bliver klikket på
  const selectedBtn = e.target;
  // tjekker om svaret er korrekt
  const isCorrect = selectedBtn.dataset.correct === "true";
  // if statement der gør knappen grøn hvis svaret er rigtigt og rød hvis det er forkert
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  // går igennem svarmulighederne (array) for at markere det rigtige svar
  // deaktivere alle knapper så man ikke kan klikke efter man har svaret
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  // viser næsteknap
  nextButton.style.display = "block";
}

// viser resultatet af quizzen, hvor mange svar man har fået rigtigt
function showScore() {
  // fjerner forrige spørgsmål
  resetState();
  // viser point
  questionElement.innerHTML = `Du fik ${score} ud af ${question.length}!`;
  // ændre knappen til prøv ige
  nextButton.innerHTML = "Prøv igen";
  // viser knappen
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  // if statement, vis næste spørgsmål, medmindre man er på sidste spørgsmål så viser den scoren
  if (currentQuestionIndex < question.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// eventlistener til næste knap, viser næste spørgsmål ellers starter den quizzen igen, hvis den er slut
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < question.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});
