let boxes = document.querySelectorAll(".box")
let reset_btn = document.querySelector(".rst-btn")
let newBtn = document.querySelector("#new-btn")
let msgContainer =document.querySelector(".msg-container")
let msg= document.querySelector("#msg")

let turnO =true; //playerX , playerO

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const resetGame = ( )=>{
        turnO =true;
        enableBoxes();
        msgContainer.classList.add("hide")

    }

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
       if (turnO){ //playerO
        box.innerHTML=" O";
        turnO = false;
       }else{ //playerX
        box.innerHTML="X"; 
        turnO = true;
       }
       box.disabled=true;

       checkWinner();
    })
}
)

const disableBoxes =() =>{
    for(let box of boxes){
       box.disabled = true;
    }
}

const enableBoxes =() =>{
    for(let box of boxes){
       box.disabled = false;
       box.innerHTML="";
    }
}
const showWinner= (winner) =>{
   msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide")
    disableBoxes();
}

const checkWinner =() =>{
    for( let pattern of winPatterns){
        console.log(pattern[0],pattern[1],pattern[2]);
        console.log(boxes[pattern[0]].innerHTML,
                    boxes[pattern[1]].innerHTML,
                    boxes[pattern[2]].innerHTML);

        let pos1val = boxes[pattern[0]].innerHTML;
        let pos2val = boxes[pattern[1]].innerHTML;
        let pos3val = boxes[pattern[2]].innerHTML;

        if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val == pos2val && pos2val == pos3val){
                console.log("winner",pos1val)

                showWinner(pos1val);
            }
        }
    }
};

newBtn.addEventListener("click", resetGame);
reset_btn.addEventListener("click", resetGame);