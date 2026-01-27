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
const r = "rock"
const p = "paper"
const s = "scissors" 
let ans = [r||p||s]
function getHumanChoice(ans) {

    console.log()
}