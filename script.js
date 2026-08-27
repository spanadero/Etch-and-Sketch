//VARIABLES
const container = document.querySelector('.container');
const gridSquare = document.getElementsByClassName("grid-square");
const btn = document.getElementById('btn');

//LOGIC
let answerUser = prompt("Write how many squares per side do you want in your grid?");

while(answerUser > 100 || answerUser < 1 || answerUser === null){
  answerUser = prompt("You can write numbers between 1-100. Try again!")
}

  let grid = answerUser ** 2;

  // LOOP TO CREATE THE GRID
  for (let i = 0; i < grid; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    container.appendChild(square);
    square.addEventListener("mouseover", () => {
    square.style.backgroundColor = "red";
});
}

// BUTTON LOGIC TO RESET THE GRID
btn.addEventListener("click", () => {
  while(container.firstChild){
  container.removeChild(container.firstChild);
  }

  answerUser = prompt("Write how many squares per side do you want in your grid?");

  while(answerUser > 100 || answerUser < 1 || answerUser === null){
  answerUser = prompt("You can write numbers between 1-100. Try again!")
  }

  grid = answerUser ** 2;

  for (let i = 0; i < grid; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    container.appendChild(square);
    square.addEventListener("mouseover", () => {
    square.style.backgroundColor = "red";
    });
  }
})