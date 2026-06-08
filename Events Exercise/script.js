// wait the page is fully load
document.addEventListener("DOMContentLoaded", function () {

const boxContainer = document.getElementById("box-container");
const newBoxButton = document.getElementById("new-box-button");
const colorForm = document.getElementById("color-form");
const colorInput = document.getElementById("color-input");

// current color 
let currentBoxColor = "lightblue";

// counter 
let boxIdCounter = 1;

// function for creating new box
function addNewBox() {
// create new div 
const box = document.createElement("div");

// adding class 
box.classList.add("box");

//save id inside
box.dataset.id = boxIdCounter;

//show id like atext inside the box
box.innerText = boxIdCounter;

//background color is current color
box.style.backgroundColor = currentBoxColor;

// adding box 
boxContainer.appendChild(box);

//increase 
boxIdCounter++;
}

//user submit color form
colorForm.addEventListener("submit", function (event) {
event.preventDefault();//not to refresh 

//save selected color
currentBoxColor = colorInput.value;

// find all boxes
const allBoxes = document.querySelectorAll(".box");

//change color for all boxes
allBoxes.forEach(function (box) {
box.style.backgroundColor = currentBoxColor;
});

//clear input 
colorInput.value = "";
});

//click on button -create new box
newBoxButton.addEventListener("click", function () {
addNewBox();
});

// press n key - create new box
document.addEventListener("keydown", function (event) {
const isNKey = event.key === "n" || event.key === "N";

//don't create box if typing inside input
const isTyping = event.target === colorInput;

if (isNKey && !isTyping) {
addNewBox();
}
});

//if double click - remove box
document.addEventListener("dblclick", function (event) {
if (event.target.classList.contains("box")) {
event.target.remove();
}
});

// if mouse over - show coordinates
document.addEventListener("mouseover", function (event) {
if (event.target.classList.contains("box")) {
event.target.innerText = "X: " + event.pageX + ", Y: " + event.pageY;
}
});

//if mouse leave -show id again
document.addEventListener("mouseout", function (event) {
if (event.target.classList.contains("box")) {
event.target.innerText = event.target.dataset.id;
}
});

});
