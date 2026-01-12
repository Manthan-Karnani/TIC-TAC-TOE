let currentPlayer='x';
let gameInfo=[[],[],[]];
let winner="";
setTimeout(() => {
    document.querySelector(".winnerDisplay").innerHTML="IT'S NOT THAT EASY!!!";
},3000);

document.querySelector(".button-01").addEventListener('click', ()=>{
    document.querySelector(".button-01").innerHTML=currentPlayer;
    gameInfo[0][0]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-01").classList.add("clicked");
    document.querySelector(".button-01").disabled=true;
   
});

document.querySelector(".button-02").addEventListener('click', ()=>{
    document.querySelector(".button-02").innerHTML=currentPlayer;
    gameInfo[0][1]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-02").classList.add("clicked");
    document.querySelector(".button-02").disabled=true;

    
});

document.querySelector(".button-03").addEventListener('click', ()=>{
    document.querySelector(".button-03").innerHTML=currentPlayer;
    gameInfo[0][2]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-03").classList.add("clicked");
    document.querySelector(".button-03").disabled=true;

    
});

document.querySelector(".button-04").addEventListener('click', ()=>{
    document.querySelector(".button-04").innerHTML=currentPlayer;
    gameInfo[1][0]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-04").classList.add("clicked");
    document.querySelector(".button-04").disabled=true;

    
});

document.querySelector(".button-05").addEventListener('click', ()=>{
    document.querySelector(".button-05").innerHTML=currentPlayer;
    gameInfo[1][1]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-05").classList.add("clicked");
    document.querySelector(".button-05").disabled=true;

});

document.querySelector(".button-06").addEventListener('click', ()=>{
    document.querySelector(".button-06").innerHTML=currentPlayer;
    gameInfo[1][2]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-06").classList.add("clicked");
    document.querySelector(".button-06").disabled=true;

});

document.querySelector(".button-07").addEventListener('click', ()=>{
    document.querySelector(".button-07").innerHTML=currentPlayer;
    gameInfo[2][0]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-07").classList.add("clicked");
    document.querySelector(".button-07").disabled=true;

});

document.querySelector(".button-08").addEventListener('click', ()=>{
    document.querySelector(".button-08").innerHTML=currentPlayer;
    gameInfo[2][1]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-08").classList.add("clicked");
    document.querySelector(".button-08").disabled=true;

});

document.querySelector(".button-09").addEventListener('click', ()=>{
    document.querySelector(".button-09").innerHTML=currentPlayer;
    gameInfo[2][2]=currentPlayer;

    if(currentPlayer=='x')
    currentPlayer='o';
    else
    currentPlayer='x';

    checkWin();
    displayWinnerName();
    document.querySelector(".button-09").classList.add("clicked");
    document.querySelector(".button-09").disabled=true;

});





function checkWin()
{
    let winCountX=0;
    let winCountO=0;
    let drawCheck=0;

    

    for(let i=0;i<3;i++)
    {
        for(let j=0;j<3;j++)
        {
            if(gameInfo[i][j]=='o')
            {
                winCountO+=1;
                drawCheck+=1;
            }
            else if(gameInfo[i][j]=='x')
            {
                winCountX+=1;
                drawCheck+=1;
            }
        }
        if(winCountO==3|| winCountX==3)
            break;
        winCountO=0;
        winCountX=0;
    }
    if(winCountO==3)
        winner="player2";
    else if(winCountX==3)
        winner="player1";

    if(drawCheck==9)
        winner="draw";


    winCountO=0;
    winCountX=0;

    for(let i=0;i<3;i++)
    {
        for(let j=0;j<3;j++)
        {
            if(gameInfo[j][i]=='o')
                winCountO+=1;
            else if(gameInfo[j][i]=='x')
                winCountX+=1;
        }
        if(winCountO==3|| winCountX==3)
            break;
        winCountO=0;
        winCountX=0;
    }

    if(winCountO==3)
        winner="player2";
    else if(winCountX==3)
        winner="player1";

    winCountO=0;
    winCountX=0;

    if(gameInfo[0][0]=='x' && gameInfo[1][1]=='x' && gameInfo[2][2]=='x')
        winner="player1";
    if(gameInfo[0][0]=='o' && gameInfo[1][1]=='o' && gameInfo[2][2]=='o')
        winner="player2";
    if(gameInfo[0][2]=='x' && gameInfo[1][1]=='x' && gameInfo[2][0]=='x')
        winner="player1";
    if(gameInfo[0][2]=='o' && gameInfo[1][1]=='o' && gameInfo[2][0]=='o')
        winner="player2";



    

        

    



}

function displayWinnerName(){
    if(winner=="player1")
        document.querySelector(".winnerDisplay").innerHTML="Player 1 has won the game";
    if(winner=="player2")
        document.querySelector(".winnerDisplay").innerHTML="Player 2 has won the game";
    if(winner=="draw")
        document.querySelector(".winnerDisplay").innerHTML="Game tied";


}