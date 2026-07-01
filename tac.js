const board = Array(9).fill("")
const second = 1000
const twoSeconds = 2*second
let i=0

const gridCells = document.querySelectorAll(".cell")
gridCells.forEach(cell =>{
    cell.addEventListener("click", ()=>{
        if(cell.textContent === "X" || cell.textContent === "O")
            return
        else{
            let sign = (i%2 === 0)?"X":"O"
            const index = cell.dataset.index
            cell.textContent = sign
            gameBoard(index, sign)
            victor()
        }
        i++
    })
})

function gameBoard(index, sign){
    board[index] = sign
}

const reset = document.querySelector("#reset")
reset.addEventListener("click",()=>{
    gameOver()
    player1Score = 0
    player2Score = 0
    drawScore = 0

    score1.textContent = 0
    score2.textContent = 0
    draw.textContent = 0
})

function gameOver(){
    board.fill("")
    i = 0
    gridCells.forEach(cell =>{
        cell.textContent = ""
    })
}
const score1 = document.querySelector("#score1")
const score2 = document.querySelector("#score2")
const draw = document.querySelector("#draw")
let player1Score = 0
let player2Score = 0
let drawScore = 0

function gameRules (){
    const rules = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]
    for(let j=0; j<rules.length; j++){
       if(board[rules[j][0]] === "X" && board[rules[j][1]] === "X" && board[rules[j][2]] === "X"){
            return 1
       }
       else if(board[rules[j][0]] === "O" && board[rules[j][1]] === "O" && board[rules[j][2]] === "O"){
            return 2
       }
    }
    if(!board.includes("")){
        return 3
    }
}

function victor (){
    let decide = gameRules()
    if(decide === 1){
        player1Score++
        score1.textContent = player1Score
        setTimeout(() => {
            gameOver()
        }, twoSeconds);
    }
    else if(decide ===2){
        player2Score++
        score2.textContent = player2Score
        setTimeout(() => {
            gameOver()
        }, twoSeconds);
    }
    else if(decide === 3){
        drawScore++
        draw.textContent = drawScore
        setTimeout(() => {
            gameOver()
        }, twoSeconds);
    }
}
