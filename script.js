let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#newBtn");
let msgContainer = document.querySelector(".msg-container");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("box is clicked");
        if (turnO){
            box.innerText = 'O';
            turnO = false
        }else{
            box.innerText = 'X';
            turnO = true;
        }
        box.disabled = true;

        checkWin();
    });
});

const resetGame = () =>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const showWinner=(winner)=>{
    msg.innerText = `Congrats!, ${winner} is winner`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};


const checkWin=()=>{
    for(pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1!="" && pos2!="" && pos3!=""){
            if(pos1 === pos2 && pos2 === pos3){
                console.log("winner",pos1);
                showWinner(pos1);
            }
        }

    }
};


newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);