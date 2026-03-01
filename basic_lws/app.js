let number1 = 0;
let number2 = 0;

const display1 = document.querySelector("#display1");
const button1 = document.querySelector("#button1");
const display2 = document.querySelector("#display2");

button1.addEventListener("click", () => {
    number1++;
    display1.textContent = number1;
});

button2.addEventListener("click", () => {
    number2++;
    display1.textContent = number2;
});