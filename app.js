let gameSeq = [];
let userSeq = [];
let btns = ["box1", "box2", "box3", "box4"];

let started = false;
let Level = 0;
let h2 = document.querySelector("h2");
let highScore = 0;

document.addEventListener("keypress", function () {
  if (started == false) {
    started = true;
    levelUp();
  }
});

function gameFlash(btn) {
  btn.classList.add("gameFlash");

  setTimeout(function () {
    btn.classList.remove("gameFlash");
  }, 250);
}

function userFlash(btn) {
  btn.classList.add("userFlash");

  setTimeout(function () {
    btn.classList.remove("userFlash");
  }, 250);
}
function levelUp() {
  userSeq = [];

  Level++;
  h2.innerText = `Level ${Level}`;

  //   random btn choose
  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];

  let randBtn = document.querySelector(`.${randColor}`);

  gameSeq.push(randColor);
  gameFlash(randBtn);
}

function checkAns(idx) {
  if (gameSeq[idx] === userSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    if (Level > highScore) {
      highScore = Level;
    }
    h2.innerHTML = `Your Highest Score: <b>${highScore}</b><br>Game Over! Your score was <b>${Level}</b> <br>Press any key to start.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

function btnPress() {
  let btn = this;
  userFlash(btn);

  let userColor = btn.classList[0];
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}
let allBtns = document.querySelectorAll(".container div[class^='box']");

for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  Level = 0;
}
