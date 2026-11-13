function add(a,b) {
    return a + b
};
function subtract(a,b) {
    return a - b
};
function multiply(a,b) {
    return a * b
}; 
function divide(a,b) {
    return a/b
};

let num1 = []
let operator 
let num2
function operate(num1,operator,num2){
   return operator(num1,num2);
};
/*const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const zero = document.getElementById("zero"); */

let digits = document.querySelectorAll(".digit")
let screen = document.querySelector(".screen");


one.addEventListener('click' , () => {
    console.log(one.textContent);
});


digits.forEach((digit) => {
    digit.addEventListener('click', () => {
        console.log(digit.textContent);
      //  let num1 = digit.textContent;
      num1.push(digit.textContent);
        console.log(`num 1 = ${num1}`);
    screen.textContent = num1.join("");
    });
});

function updateNumOne() {
    //start here
}
