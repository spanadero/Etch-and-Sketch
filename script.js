//VARIABLES
const container = document.querySelector('.container');
const gridSquare = document.getElementsByClassName("grid-square");

//LOGIC
let answerUser = prompt("Write how many squares per side do you want in your grid");

if(answerUser > 100){
  answerUser = prompt("You can't write more than 100 squares per side. Try again!")
}else{

  const grid = answerUser ** 2;

  // LOOP TO CREATE THE GRID
  for (let i = 0; i <= grid; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    container.appendChild(square);
    square.addEventListener("mouseover", () => {
    square.style.backgroundColor = "red";
});
}
}