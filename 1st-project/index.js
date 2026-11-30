console.log("Hello Word")

function getComputerChoice() {
    let randomNumber =
        Math.random();

    if (randomNumber < 0.33) {
        return "rock";
    }
    else if (randomNumber < 0.65) {
        return "paper";
    }
    else {
        return "scissors";
    }

}

console.log(getComputerChoice());


function getHumanChoice() {
    let humanChoice =
        prompt("Please choose rock, paper or scissors");
    return humanChoice;
}

console.log(getHumanChoice());


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    // Convert choices to lowercase
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    // Check for a tie
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    }

    // Check if the human wins
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    }

    // Otherwise, the computer wins
    else {
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }

    // Display current scores
    console.log(`Human Score: ${humanScore}`);
    console.log(`Computer Score: ${computerScore}`);
}

playRound("rock", "scissors");
playRound("paper", "rock");
playRound("scissors", "rock");
playRound("ROCK", "ROCK");

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {

        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        }

        else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        }

        else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        }

        console.log(`Your score: ${humanScore}`);
        console.log(`Computer score: ${computerScore}`);
    }

    //Play five rounds
    playRound("rock", "scissors");
    playRound("paper", "rock");
    playRound("scissors", "rock");
    playRound("rock", "paper");
    playRound("paper", "scissors");

    // Declare the final winner
    console.log("FINAL RESULTS");
    console.log(`Your final score: ${humanScore}`);
    console.log(`Computer final score: ${computerScore}`);


    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game!");
    }

    else if (computerScore > humanScore) {
        console.log("You lost the game! Better luck next time.");
    }

    else {
        console.log("The game is a tie!");
    }
}

//Start the game
playGame();