const board = []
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
            gameRules()
        }
        i++
    })
})

function gameBoard(index, sign){
    board[index] = sign
    console.log(board)
}

const reset = document.querySelector("#reset")
reset.addEventListener("click",()=>{
    board.length = null
    i = 0
    gridCells.forEach(cell =>{
        cell.textContent = ""
    })
})

const score1 = document.querySelector("#score1")
const score2 = document.querySelector("#score2")
const draw = document.querySelector("#draw")
let player1Score = 0
let player2Score = 0
let drawScore = 0
function gameRules (){
    const rules = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]
    for(let j=0; j<=rules.length; j++){
       if(board[rules[j][0]] === "X" && board[rules[j][1]] === "X" && board[rules[j][2] === "X"]){
        player1Score++
        score1.textContent = player1Score
       }
       else if(board[rules[j][0]] === "Y" && board[rules[j][1]] === "Y" && board[rules[j][2]] === "Y"){
        player2Score++
        score2.textContent = player2Score
       }
       else{
        drawScore += 1
        draw.textContent = drawScore
       }
    }
}
