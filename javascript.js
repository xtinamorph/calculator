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
let num2 = []
function operate(num1,operator,num2){
   return operator(num1,num2);
};

let digits = document.querySelectorAll(".digit")
let screen = document.querySelector(".screen");
//let operators = document.querySelectorAll(".operator");

digits.forEach((digit) => {
    digit.addEventListener('click', () => {
        if (operator == undefined) {
      num1.push(digit.textContent);
    screen.textContent = num1.join("");
    } else {
        num2.push(digit.textContent);
        screen.textContent += ` ${num2.join("")}`;
    }
    });
});

const operators = {
    divide: (a,b) => a/b,
    multiply: (a,b) => a * b,
    subtract: (a,b) => a - b,
    add: (operator) => operator = add(),
};
document.getElementById("operators").addEventListener("click", (event) => {
 const btn = event.target;
 if(!btn.matches('button')) return; 
 if(btn.dataset.operator !== undefined) {
    chooseOperator(btn.dataset.operator)
    screen.textContent += ` ${btn.textContent}`;
 }
 }); 

 function chooseOperator(op) {
     operator = op 
    //get code below to work
  //  screen.textContent += ` ${operator}`
 }; 
// console.log(operator);
