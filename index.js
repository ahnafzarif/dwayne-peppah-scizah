
const choices = ["👊", "🖐️", "✌️"]
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById('playerScoreDisplay');
const computerScoreDisplay = document.getElementById('computerScoreDisplay');
let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result ="";

    if(playerChoice === computerChoice){
        result = "Tie!"
    }
    else{
        switch(playerChoice){
            case "👊":
                result = (computerChoice === "✌️") ? "You Win!" : "You Lose!"
                break;
            case "🖐️":
                result = (computerChoice === "👊") ? "You Win!" : "You Lose!"
                break;
            case "✌️":
                result = (computerChoice === "🖐️") ? "You Win!" : "You Lose!"
                break;
        }
    }
    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;
    
    resultDisplay.classList.remove("greenText", "redText", "whiteText");

    switch(result){
        case "You Win!":
            resultDisplay.classList.add("greenText");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break
        case "You Lose!":
            resultDisplay.classList.add("redText");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break
        case "Tie!":
            resultDisplay.classList.add("whiteText");
            playerScore++;
            computerScore++;
            playerScoreDisplay.textContent = playerScore;
            computerScoreDisplay.textContent = computerScore;
            break
    }
}
