let userScore=0;
let compScore=0;

const userScoreVal=document.querySelector("#user-score");
const compScoreVal=document.querySelector("#comp-score");
const choices =document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const genComputerChoice=()=>{
    const options=["rock","paper","scissors"];
    const idx=Math.floor(Math.random()*3);
    return options[idx];
};

const drawGame=()=>{
    msg.innerText="Game draw";
};

const showWinner=(userWin)=>{
    if(userWin){

        msg.innerText="You win!";
        userScore++;
        userScoreVal.innerText=userScore;
    }else{
        msg.innerText="You lose!";
        compScore++;
        compScoreVal.innerText=compScore;
    }
};

const playGame= (userChoice)=>{
    console.log("user-choice = ",userChoice);
    //Generate comp choice
    const compChoice=genComputerChoice();
    console.log("comp choice =",compChoice);
    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice === "rock"){
            userWin=compChoice === "paper"? false : true;
        }else if(userChoice === "paper"){
            userWin =compChoice === "scissors"? false : true;
        }else{
            userWin =compChoice === "rock"? false : true;
        }
        showWinner(userWin);
    }
    
};

choices.forEach((choice)=>{

    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
    
});
