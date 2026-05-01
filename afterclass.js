let count = 0;

const countDisplay = document.getElementById("Count");
const increaseBtn = document.getElementById("button-increase");
const decreaseBtn = document.getElementById("button-decrease");
const resetBtn = document.getElementById("button-reset");


function updateDisplay() {
    countDisplay.textContent = count.toString().padStart(2, '0');
}


increaseBtn.onclick = function () {
    count++;
    updateDisplay();
};


decreaseBtn.onclick = function () {
    count--;
    updateDisplay();
};


resetBtn.onclick = function () {
    count = 0;
    updateDisplay();
};