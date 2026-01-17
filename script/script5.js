let win, timer, timer2, i = 0;
let text = "Match";
let paragraph = document.getElementById("spanMatch");
let multiClickWarning = document.getElementById("multiClickWarning");
let btn1isClicked = false

function openGamePage(){
    if(btn1isClicked == true){
        multiClickWarning.innerHTML = "You are already in a game!"
    }
    if(btn1isClicked == false){
        win = open("./gamePage/game.html", "_blank", "")
        multiClickWarning.innerHTML = "Game Started!";
        const interval = setInterval(() => {
            if (win.closed) {
                clearInterval(interval);
                window.alert('win Closed');
                btn1isClicked = false;
                if(multiClickWarning.innerHTML == "You are already in a game!" || multiClickWarning.innerHTML == "Game Started!"){
                    multiClickWarning.innerHTML = "Your game has finished. You Can play again now!"
                }
                else{
                    multiClickWarning.innerHTML = "your last attempt is: No Data"
                }
            }
        }, 500);
    }
    btn1isClicked = true;
}

function startTyping(){
    paragraph.innerHTML = ""
    timer = setInterval(function(){
        paragraph.innerText += text[i]
        i++ 
        if(i >= text.length){
            i = 0;
            clearInterval(timer);
            timer2 = setTimeout(startTyping, 1000);
        }
    }, 500)
}

startTyping();
