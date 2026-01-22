//   first we create  array 

const questions = [
    // in questions we create objects for each quizz
{
    question: "What is 2 + 2?",
    // we create another array name as answers 
    answers: [ 
        // in answers we create objects for different options 
        { text: "3", correct: false },  
        { text: "4", correct: true },
        { text: "5", correct: false },
        { text: "22", correct: false }
    ]
},
{
    question: "Which one is largest animal in world?",
    answers: [
        { text: "shark", correct: false },  
        { text: "blue whale", correct: true },
        { text: "Elephant", correct: false },
        { text: "Giraff", correct: false }
    ]
},
{
    question: "Which one is the smallest continent in the world?",
    answers: [
        { text: "Asia", correct: false },  
        { text: "Africa", correct: false },
        { text: "Amrica", correct: false },
        { text: "Australia", correct: true }
    ]
},
{
    question: "which is the largest desert in the world?",
    answers: [
        { text: "Kalahari", correct: false },  
        { text: "Gobi", correct: false },
        { text: "Sahara", correct: true },
        { text: "Antractica", correct: false }
    ]
}

]

//  by dom we grt our elements 
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
let currentQuestionIndex = 0; // our question index
let score = 0;  

//    first this function start when page reload 
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion(); // another function run in startQuiz function to show all the question
}
function showQuestion() {
    resetState(); // a function that remove the privious question
    
    let currentQuestion = questions[currentQuestionIndex]; //it show current question ans answer
   let questionNo = currentQuestionIndex + 1; // it show us question number
  questionElement.innerHTML = questionNo + "." + currentQuestion.question;
  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");// for every answer first we create button
    button.innerHTML = answer.text; // adding text on the button    
    button.classList.add("btn");// adding style on button by giving them btn class
    answerButtons.appendChild(button); //adding button in a div named answer button 
    if(answer.correct) {
        button.dataset.correct = answer.correct;// tell if answer is true give it value to button arrtibute
    }
    button.addEventListener("click", selectAnswer); // tell when button is clicked run selectanswer function
  });
} 

function resetState() { 
    // Hide the "Next" button from the UI
    nextButton.style.display = "none";

    // Loop until there are no child elements inside answerButtons
    while (answerButtons.firstChild) { 
        
        // Remove the first child element (answer button)
        answerButtons.removeChild(answerButtons.firstChild);
    }   
}


function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";   
    if(isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
     nextButton.style.display= "block";
}
   
   function showScore(){
    resetState();
    questionElement.innerHTML=`your score is :${score} out of ${questions.length}!`
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
   }




   function handleNextbtn(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
   }

 nextButton.addEventListener("click", () =>{
    if(currentQuestionIndex < questions.length){
        handleNextbtn();
    }
    else{
        startQuiz();
    }

 } )
startQuiz();

