const board=document.getElementById("board")

let seconds=0
let timerInterval

// create grid
for(let i=0;i<81;i++){

let input=document.createElement("input")
input.type="text"
input.maxLength=1
input.classList.add("cell")

board.appendChild(input)

}

// timer
function startTimer(){

clearInterval(timerInterval)
seconds=0

timerInterval=setInterval(function(){

seconds++
document.getElementById("timer").innerText="Time: "+seconds+"s"

},1000)

}

// allow only numbers
document.addEventListener("input",function(e){

if(e.target.classList.contains("cell")){

let v=e.target.value

if(v<1 || v>9){
e.target.value=""
return
}

let grid=getBoard()

let index=[...document.querySelectorAll(".cell")].indexOf(e.target)

let row=Math.floor(index/9)
let col=index%9

grid[row][col]=0

if(!isValid(grid,row,col,parseInt(v))){
e.target.classList.add("error")
}else{
e.target.classList.remove("error")
}

}

})

function getBoard(){

let cells=document.querySelectorAll(".cell")
let grid=[]

for(let i=0;i<9;i++){

grid[i]=[]

for(let j=0;j<9;j++){

let val=cells[i*9+j].value
grid[i][j]=val==""?0:parseInt(val)

}

}

return grid

}

function setBoard(grid){

let cells=document.querySelectorAll(".cell")

for(let i=0;i<9;i++){
for(let j=0;j<9;j++){

cells[i*9+j].value=grid[i][j]===0?"":grid[i][j]

}
}

}

function isValid(board,row,col,num){

for(let x=0;x<9;x++){
if(board[row][x]==num || board[x][col]==num)
return false
}

let sr=row-row%3
let sc=col-col%3

for(let i=0;i<3;i++){
for(let j=0;j<3;j++){

if(board[sr+i][sc+j]==num)
return false

}
}

return true

}

function solve(board){

for(let r=0;r<9;r++){
for(let c=0;c<9;c++){

if(board[r][c]==0){

for(let n=1;n<=9;n++){

if(isValid(board,r,c,n)){

board[r][c]=n

if(solve(board)) return true

board[r][c]=0

}

}

return false

}

}
}

return true

}

function solveSudoku(){

let grid=getBoard()

if(solve(grid)){
setBoard(grid)
document.getElementById("result").innerText="Solved by Algorithm "
}else{
document.getElementById("result").innerText="No Solution "
}

}

function clearBoard(){

let cells=document.querySelectorAll(".cell")
cells.forEach(c=>{

c.value=""
c.classList.remove("error")

})

document.getElementById("result").innerText=""

}

// base solution
const solutionGrid=[
[5,3,4,6,7,8,9,1,2],
[6,7,2,1,9,5,3,4,8],
[1,9,8,3,4,2,5,6,7],
[8,5,9,7,6,1,4,2,3],
[4,2,6,8,5,3,7,9,1],
[7,1,3,9,2,4,8,5,6],
[9,6,1,5,3,7,2,8,4],
[2,8,7,4,1,9,6,3,5],
[3,4,5,2,8,6,1,7,9]
]

function generateSudoku(){

let grid=JSON.parse(JSON.stringify(solutionGrid))

let holes=document.getElementById("difficulty").value

while(holes>0){

let r=Math.floor(Math.random()*9)
let c=Math.floor(Math.random()*9)

if(grid[r][c]!=0){
grid[r][c]=0
holes--
}

}

setBoard(grid)

document.getElementById("result").innerText="New Puzzle Generated"

startTimer()

}

function checkSudoku(){

let grid=getBoard()

for(let r=0;r<9;r++){
for(let c=0;c<9;c++){

let num=grid[r][c]

if(num===0){
document.getElementById("result").innerText="Puzzle not complete"
return
}

grid[r][c]=0

if(!isValid(grid,r,c,num)){
document.getElementById("result").innerText="Pattern Incorrect "
return
}

grid[r][c]=num

}
}

document.getElementById("result").innerText="Sudoku Correct "

}

function showSolution(){

setBoard(solutionGrid)

document.getElementById("result").innerText="Correct Pattern Shown "

}

window.onload=generateSudoku