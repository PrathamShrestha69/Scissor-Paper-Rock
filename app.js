let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

//user  Choice
choices.forEach((choice) => {
  // console.log(choice);
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log(userChoice);
    playGame(userChoice);
  });
});

//comp Choice
const genCompChoice = () => {
  const opt = ["rock", "paper", "scissors"];
  const randomNum = Math.floor(Math.random() * 3);
  return opt[randomNum];
};

const drawGame = () => {
  msg.innerText = "Draw! Play again";
  msg.style.backgroundColor = "green";
};

const showWinner = (userWin) => {
  if (userWin == true) {
    userScore++;
    msg.innerText = "You win!";
    msg.style.backgroundColor = "black";
    userScorePara.innerText = userScore;
  } else {
    compScore++;
    msg.innerText = "You lose";
    msg.style.backgroundColor = "Red";
    compScorePara.innerText = compScore;
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();
  if (userChoice === compChoice) {
    drawGame();
  } else {
    var userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin);
  }
};
