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
let equals = document.getElementById("equals");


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
    add: (a,b) => a + b,
};
document.getElementById("operators").addEventListener("click", (event) => {
 const btn = event.target;
 if(!btn.matches('button')) return; 
 if(btn.dataset.operator !== undefined) {
    const changeLater = btn.dataset.operator
    if(operators[changeLater]) {
        operator = operators[changeLater]
    }
    screen.textContent += ` ${btn.textContent}`;
    console.log(operator);
 }
 }); 


equals.addEventListener("click", () => {
let result = operate(num1,operator,num2);
console.log(operator)

//return result
})