console.log("Hello World")

/*
Create a function that randomly returns "rock,paper or scissors" from the computer
*/

function getComputerChoice() {
    let choice = new Array("rock", "paper", "scissors");
    let ranChoice = Math.floor(Math.random() * choice.length)
    console.log(choice[ranChoice])
    
}
/*
Create a function that gets the human choice
*/
function getHumanChoice() {
    hChoice = prompt("Please input one of the three choices- rock, paper, scissors")
    console.log(hChoice)
}
getComputerChoice()
getHumanChoice()