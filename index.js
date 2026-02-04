// Get the HTML elements 
const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// Create the counter variable 
let count = 0; //The value can change

// Increase button logic
increaseBtn.addEventListener("click", function() { //Listens for a click
    count++; //Increase the number
    countDisplay.textContent = count; //Update the screen
});

// Decrease button logic
decreaseBtn.addEventListener("click", function() {
    count--;
    countDisplay.textContent = count;
});

// Reset button logic
resetBtn.addEventListener("click", function() {
    count = 0;
    countDisplay.textContent = count;
})