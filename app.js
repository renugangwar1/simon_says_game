let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", 'green', "blue"];



let started = false;
let level = 0;

let h2 = document.querySelector("h2");

function startGame() {
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();
    }
}

// A key press or a tap anywhere starts the game.
document.addEventListener("keypress", startGame);
document.addEventListener("click", startGame);

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");

    }, 250);

}


function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");

    }, 250);
}

function levelUp() {
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;

    //random btn choose
    let randIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}


function checkAns(idx) {
    // console.log("current level :", level);

    // let idx = level-1;

    if (userSeq[idx] == gameSeq[idx]) {
        // console.log("same value");
      if(userSeq.length == gameSeq.length){
       setTimeout(levelUp, 1000);
        
       
      }

    } else {
        h2.innerHTML= `Game Over! Your score was <b>${level}</b> <br>  Press any key or tap to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        reset();
    };
}

function btnPress(event) {
    // Before the game starts, let the tap through so that it starts the game.
    if (!started) return;
    event.stopPropagation();

    // console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);

}
let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq=[];
    level=0;
}