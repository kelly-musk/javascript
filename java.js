const rockbtn = document.getElementById("rock");
const paperbtn = document.getElementById("paper");
const scissorsbtn = document.getElementById("scissors");
const PlayerDisplay = document.getElementById("PlayerDisplay");
const ComputerDisplay = document.getElementById("ComputerDisplay");
const resultsDisplay = document.getElementById("resultsDisplay");
const playerDisplayscore = document.getElementById("playerscore");
const computersDisplayscore = document.getElementById("computerscore");

let playerscore = 0;
let computerscore = 0;

const choices = {
  rock: "rock",
  paper: "paper",
  scissors: "scissors",
};

function getcomputerchoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// function animatedisplay(element) {
//     element.classlist.remove('animate');
//     void element.offsetWidth;
//     element.classlist.add('animate');
// }

function displaychoice(playerchoice, computerchoice) {
  PlayerDisplay.textContent = choices[playerchoice];
  ComputerDisplay.textContent = choices[computerchoice];
  // animatedisplay(PlayerDisplay);
  // animatedisplay(ComputerDisplay);
}

function winchecker(playerchoice, computerchoice) {
  if (playerchoice === computerchoice) return "tie";
  if (
    (playerchoice === "rock" && computerchoice === "scissors") ||
    (playerchoice === "paper" && computerchoice === "rock") ||
    (playerchoice === "scissors" && computerchoice === "paper")
  ) {
    return "playerchoice";
  } else {
    return "computerchoice";
  }
}

// function scorecal(){
//     const Winnerscore = ;

//     if (Winnerscore === "ITS A DRAW TRY AGAIN") {
//         playerscore = playerscore ;
//     }
//      if (Winnerscore === "ITS A DRAW TRY AGAIN") {
//         computerscore = computerscore;
//     } else if (Winnerscore === "YOU LOSE TRY GO HARDER" ){
//         computerscore++;
//     } else {
//         playerscore++;
//     }
// }

function playgame(playerchoice) {
  const computerchoice = getcomputerchoice();
  const winner = winchecker(playerchoice, computerchoice);

  displaychoice(playerchoice, computerchoice);

  playerDisplayscore.textContent = playerscore;
  computersDisplayscore.textContent = computerscore;

  let reslut = "";

  if (winner === "tie") {
    reslut = "ITS A DRAW TRY AGAIN";
  } else if (winner === "playerchoice") {
    reslut = " YOU WIN ";
    if (reslut === "YOU WIN ") {
      playerscore = playerscore + 1;
    } else {
      computerscore = computerscore + 1;
    }
  } else {
    reslut = "YOU LOSE TRY GO HARDER";
    if (reslut === " YOU WIN ") {
      computerscore = computerscore + 1;
    } else {
      playerscore = playerscore + 1;
    }
  }

  // const Winnerscore = winner;

  //     if (Winnerscore === 'tie') {
  //         playerscore ;
  //         computerscore = computerscore;
  //     } else if (Winnerscore === 'playerchoice' ){
  //         playerscore++;
  //     } else {
  //         computerscore++;
  //     }

  resultsDisplay.textContent = reslut;
}

rockbtn.addEventListener("click", () => playgame("rock"));
paperbtn.addEventListener("click", () => playgame("paper"));
scissorsbtn.addEventListener("click", () => playgame("scissors"));
