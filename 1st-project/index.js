console.log("Hello Word")

 function getComputerChoice() {
    let randomNumber=
    Math.random();

    if(randomNumber < 0.33) {
        return "rock";
    }
    else if (randomNumber<0.65) {
        return "paper";
    }
    else {
        return "scissors";
    }
    
}

console.log(getComputerChoice());


function getHumanChoice() {
    let humanChoice=
prompt("Please choose rock, paper or scissors");
    return humanChoice;
}

console.log(getHumanChoice());  
 