const operators = {
    divide: (a,b) => a/b,
    multiply: (a,b) => a * b,
    subtract: (a,b) => a - b,
    add: (a,b) => a + b,
};

let num1 = []
let operator 
let num2 = []
let oldOperator
let result

function operate(num1,operator,num2){
    num1 = +num1.join("");
    num2 = +num2.join("");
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
     
    } else if (operator !== undefined) {
        num2.push(digit.textContent);
        let why = parseFloat(num2);
        screen.append(` ${why}`);
    }
    });
});

document.getElementById("operators").addEventListener("click", (event) => {
 let btn = event.target;
 if(!btn.matches('button')) return; 
  let changeLater = btn.dataset.operator
if(operators[changeLater] && operator == undefined && num2.length == 0) {
    operator = operators[changeLater];
    oldOperator = operator;
     screen.textContent += ` ${btn.textContent}`;
    };
if (operator !== undefined && num2.length !== 0 && result == undefined) {
    newResult = operate(num1,oldOperator,num2);
    num2 = [];
    num1 = [newResult]; 
    operator = operators[changeLater];
    screen.textContent = `${num1} ${btn.textContent}`;
    };
 
 }); 


equals.addEventListener("click", () => {
result = operate(num1,operator,num2);
num1 = [result];
num2 = []
operator = undefined;
screen.textContent = result
})