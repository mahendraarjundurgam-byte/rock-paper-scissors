alert("                   Welcome to R-P-S Game!\n                   Click OK to start playing.")
let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll('.choice');
const msg = document.getElementById('msg');
const userScorePara = document.getElementById('user-score');
const compScorePara = document.getElementById('comp-score');
const newGameBtn = document.getElementById("new-game");
newGameBtn.addEventListener("click", () => {
    userScore = 0;
    compScore = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    msg.innerText = "Play your Move";
    msg.style.backgroundColor = "#081b31";
    choices.forEach(c => c.classList.remove('selected'));
});
const toggleBtn = document.getElementById("toggle-about");
const aboutBox = document.getElementById("about-box");
toggleBtn.addEventListener("click", () => {
    aboutBox.classList.toggle("show");
    toggleBtn.innerText = aboutBox.classList.contains("show") ? "Close" : "About";
});
const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissor'];
    return options[Math.floor(Math.random() * options.length)];
};

const drawGame = () => {
    msg.innerText = "Game was Draw. Play Again.";
    msg.style.backgroundColor = "#081b31";
};
const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lost. ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};
const playGame = (userChoice) => {
    if(!userChoice) return;
    const compChoice = genCompChoice();
    if(userChoice === compChoice){
        drawGame();
        return;
    }
    let userWin = false;
    if(userChoice === "rock") userWin = compChoice === "scissor";
    else if(userChoice === "paper") userWin = compChoice === "rock";
    else if(userChoice === "scissor") userWin = compChoice === "paper";

    showWinner(userWin, userChoice, compChoice);
};
choices.forEach(choiceEl => {
    choiceEl.addEventListener('click', () => {
        const userChoice = choiceEl.getAttribute('id').toLowerCase();
        choices.forEach(c => c.classList.remove('selected'));
        choiceEl.classList.add('selected');
        playGame(userChoice);
    });
});