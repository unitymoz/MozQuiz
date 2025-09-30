
const startBtn = document.querySelector('.start-btn');
const popupInfo = document.querySelector('.popup-info');
const exitBtn = document.querySelector('.exit-btn');
const main = document.querySelector('.main');
const continueBtn = document.querySelector('.continue-btn');
const quizSection = document.querySelector('.quiz-section');
const quizBox = document.querySelector('.quiz-box');
const resultBox = document.querySelector('.result-box');
const tryAgainBtn = document.querySelector('.tryAgain-btn');
const gohomeBtn = document.querySelector('.goHome-btn');
var sobreLink = document.getElementById('sobreLink');
var sobrePopup = document.getElementById('sobrePopup');
var closeBtn = document.querySelector('.close-btn');
var homebtn = document.getElementById('homeLink');
var servicePopup = document.getElementById('servicePopup');
var serviceLink = document.getElementById('serviceLink');
var closeBtn2 = document.querySelector('.close-btn2');
var closeBtn3 = document.querySelector('.close-btn3');


sobreLink.onclick = function() {
    sobrePopup.classList.add('active');
    homebtn.classList.remove('active');
    sobreLink.classList.add('active');
    main.classList.add('active');


};


serviceLink.onclick = function() {
    servicePopup.classList.add('active');
    homebtn.classList.remove('active');
    serviceLink.classList.add('active');
    main.classList.add('active');


};



closeBtn.onclick = function() {
    sobrePopup.style.display = "block";
    homebtn.classList.add('active');
    sobreLink.classList.remove('active');
    main.classList.remove('active');
    sobrePopup.classList.remove('active');
};


closeBtn2.onclick = function() {
    servicePopup.style.display = "block";
    homebtn.classList.add('active');
    serviceLink.classList.remove('active');
    main.classList.remove('active');
    servicePopup.classList.remove('active');
};


startBtn.onclick = function() {
    popupInfo.classList.add('active');
    main.classList.add('active');

}

exitBtn.onclick = function() {
    popupInfo.classList.remove('active');
    main.classList.remove('active');
}

continueBtn.onclick = function() {
    quizSection.classList.add('active');
    popupInfo.classList.remove('active');
    main.classList.remove('active');
    quizBox.classList.add('active');



    showQuestions(0);
    questionCounter(1);
    headerScore();
    
}




tryAgainBtn.onclick = function() {
    quizBox.classList.add('active');
    nextBtn.classList.remove('active');
    resultBox.classList.remove('active');
    

    
    questionCount = 0;
    questionNumb = 1;
    UserScore = 0;
    showQuestions(questionCount);
    questionCounter(questionNumb);
    

    headerScore();
}



gohomeBtn.onclick = function() {
    quizSection.classList.remove('active');
    nextBtn.classList.remove('active');
    resultBox.classList.remove('active');

    
    questionCount = 0;
    questionNumb = 1;
    UserScore = 0;
    showQuestions(questionCount);
    questionCounter(questionNumb);

}



closeBtn3.onclick = function() {
    resultBox.classList.add('active');
    nextBtn.classList.remove('active');
    quizBox.classList.remove('active');

   
    

    showResultBox();
    
    
}





let questionCount = 0;
let questionNumb = 1;
let UserScore = 0;


var nextBtn = document.querySelector('.next-btn');

nextBtn.onclick = () => {
    if (questionCount < questions.length - 1){
    questionCount++;
    showQuestions(questionCount);

    questionNumb++;
    questionCounter(questionNumb);


    nextBtn.classList.remove('active');


    }
    else{

        showResultBox();
    }
}


var optionList = document.querySelector('.option-list');



function toggleMenu() {
    const menu = document.getElementById('menu');
    menu.classList.toggle('show');
  }
  



function showQuestions(index) {
    const questionText = document.querySelector('.question-text');
    questionText.textContent = `${questions[index].question}`;

    let optionTag = `<div class="option"><span>${questions[index].options[0]}</span></div>
    <div class="option"><span>${questions[index].options[1]}</span></div>
    <div class="option"><span>${questions[index].options[2]}</span></div>
    <div class="option"><span>${questions[index].options[3]}</span></div>`;

    
    optionList.innerHTML = optionTag;


    var option = document.querySelectorAll('.option');
    for (let i=0; i < option.length; i++) {
        option[i].setAttribute('onclick', 'optionSelected(this)')
    }

}


function optionSelected(answer) {
    let userAnswer = answer.textContent;
    let correctAnswer = questions[questionCount].answer;
    let allOptions = optionList.children.length;


    if (userAnswer == correctAnswer) {
        answer.classList.add('correct');
        UserScore += 1;
        headerScore();
    }
    else
    {
        answer.classList.add('incorrect');
        for (let i = 0; i < allOptions; i++) {
            if (optionList.children[i].textContent == correctAnswer) {
                optionList.children[i].setAttribute('class', 'option correct');
            }
    
        }

    }


    for (let i = 0; i < allOptions; i++) {
        optionList.children[i].classList.add('disabled');

    }

    nextBtn.classList.add('active');


}

function questionCounter(index) {
    var questionTotal = document.querySelector('.question-total');
    questionTotal.textContent = `${index} de ${questions.length} Perguntas`;
}


function headerScore() {
        var headerScoreText = document.querySelector('.header-score');
        headerScoreText.textContent = `Score: ${UserScore} / ${questions.length}`;

}


function showResultBox() {
    quizBox.classList.remove('active');
    resultBox.classList.add('active');

    var scoreText = document.querySelector('.score-text');
    scoreText.textContent = `Acertaste ${UserScore} das ${questions.length}`;

    var circularProgress = document.querySelector('.circular-progress');
    var progressValue = document.querySelector('.progress-value');
    let progressStartValue = -1;
    let ProgressEndValue = (UserScore / questions.length) * 100;
    let speed = 20;

    let progress = setInterval(() => {
        progressStartValue ++;
        
        progressValue.textContent = `${progressStartValue}%`;
        circularProgress.style.background = `conic-gradient(#00a63d ${progressStartValue * 3.6}deg, rgba(5, 2, 2, 0.1) 0deg)`;

        if (progressStartValue >= ProgressEndValue) {
            clearInterval(progress);
        }
    }, speed)

}

