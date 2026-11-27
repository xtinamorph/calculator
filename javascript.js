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
let last = document.querySelector(".last");
let current = document.querySelector(".current");
let equals = document.getElementById("equals");
let clear = document.getElementById("clear");
let deleteItem = document.getElementById("delete")


digits.forEach((digit) => {
    digit.addEventListener('click', () => {
        if (operator == undefined) {
      num1.push(digit.textContent);
    current.textContent = num1.join("");
     
    } else if (operator !== undefined) {
        num2.push(digit.textContent);
        current.textContent = num2.join("");
        //fix this code. figure out why its not working
    }
    });
});

document.getElementById("operators").addEventListener("click", (event) => {
 let btn = event.target;
 if(!btn.matches('button')) return; 
  let changeLater = btn.dataset.operator
if(operators[changeLater] && num2.length == 0) {
    operator = operators[changeLater];
    oldOperator = operator;
     last.textContent = `${num1.join("")} ${btn.textContent}`;
    };
if (operator !== undefined && num2.length !== 0 && result == undefined) {
    newResult = operate(num1,oldOperator,num2);
    num2 = [];
    num1 = [newResult]; 
    operator = operators[changeLater];
    last.textContent = `${num1} ${btn.textContent}`;
    };
 
 }); 

equals.addEventListener("click", () => {
result = operate(num1,operator,num2);
let secondNum = num2.join("");
num1 = [result];
num2 = []
operator = undefined;
current.textContent = result
last.textContent += ` ${secondNum} =`
}); 

clear.addEventListener("click", () => {
    num1 = [];
    num2 = [];
    operator = undefined; 
    current.textContent = 0;
    last.textContent = '';
});

deleteItem.addEventListener("click", () => {
    if (num2.length !== 0) {
        num2 = num2.slice(0,-1);
        current.textContent = num2.join("")
    } else if (operator !== undefined && num2.length == 0) {
        operator = undefined 
        current.textContent = num1.join("")
        last.textContent = ''
    } else if (operator == undefined) {
        num1 = num1.slice(0,-1);
        current.textContent = num1.join("");
    } if (num1.length == 0) {
        current.textContent = "0"
    }
});

