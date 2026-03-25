let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
//generate computer choice

const msgContainer= document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
const genCompChoice=()=>{
    const option=["rock","paper","scissors"];
    const randomIndex=Math.floor(Math.random()*3);
    return option[randomIndex];
};

const drawGame=()=>{
        console.log("GAME IS DRAW 🫡");
        
        msg.innerText ="GAME IS DRAW 🫡"
        msg.style.backgroundColor=" darkturquoise";
    };


    const happyCongrats=()=>{
 const option=["AMAZING 🎉🎉","MARVALOUS🙌💕","FAB!!!!(❁´◡`❁)","SUPERB╰(*°▽°*)╯","NICE WIN(★‿★)","LUCKY CHOICE🎉😍🫡"];
  const randomIndex=Math.floor(Math.random()*5);
  return option[randomIndex];}
 
 const showWinner=(userWin)=>{
    if(userWin) {
        userScore++;
        userScorePara.innerText=userScore;
      msg.innerText=happyCongrats() ;
      msg.style.backgroundColor="green";
    } else{
       compScore++;
       compScorePara.innerText=compScore;
       msg.innerText= 'YOU LOOSE BOOOOO!!!!😔😔'; 
    msg.style.backgroundColor="red"; }
    };

const playGame = (userChoice) => {
    console.log("userChoice=" + userChoice);
    const compChoice=genCompChoice();
    console.log("computerChoice=" + compChoice);

    if(userChoice===compChoice ){
        //Draw Game 
        drawGame();
    } else{
        let userWin=true;
        //paper,scissors
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true;
         //rock,scissors
        }else if (userChoice="paper"){
            userWin=compChoice==="scissor"?false:true;
            //paper,rock
        }else(userchoice="scissor")=>{
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin);
}};


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
});