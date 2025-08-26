let p1total =0;
let p2total =0;
let round = 1;
 
function rolldice(){
    return Math.floor(Math.random()*6)+1;
}

function playaround(){
    if(round<=3){
        let p1Roll = rolldice();
        let p2Roll = rolldice();

    p1total=p1total+p1Roll;
    p2total = p2total+p2Roll;

    document.querySelector("#p1score").innerText ="Player1 score: "+p1total;
    document.querySelector("#p2score").innerText ="Player2 score: "+p2total;
    document.querySelector("#round").innerText ="Round: "+round;
    round++;
    
    if(round>3){
        if(p1total>p2total){
            document.querySelector("#result").innerText="Player1 wins";
        }
        else if(p2total>p1total){
            document.querySelector("#result").innerText="Player2 wins";
        }
        else{
            document.querySelector("#result").innerText="Tie";
        }
        
    }
    }

}
