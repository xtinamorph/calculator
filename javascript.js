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
    }if (result !== undefined && operator == undefined) {
        num1 = []
        result = undefined
        num1.push(digit.textContent);
        current.textContent = num1.join("");
    } 
    });
});

document.getElementById("operators").addEventListener("click", (event) => {
 let btn = event.target;
 if(!btn.matches('button')) return; 
  let operatorChoice = btn.dataset.operator
if(operators[operatorChoice] && num2.length == 0) {
    operator = operators[operatorChoice];
    oldOperator = operator;
    let numOne = Number(num1.join("")).toFixed(2);
     last.textContent = `${Number(numOne)} ${btn.textContent}`;
    };
if (operator !== undefined && num2.length !== 0 && result == undefined) {
    newResult = operate(num1,oldOperator,num2);
    if (newResult == Infinity) {
    alert('WARNING! Number too large');
};
    num2 = [];
    num1 = [newResult]; 
    operator = operators[operatorChoice];
    last.textContent = `${Number(newResult.toFixed(2))} ${btn.textContent}`;
    };
 
 }); 
 function appendDecimal(){
    if (operator == undefined && !num1.includes('.')){
        num1.push('.')
        current.textContent = num1.join("")
    }else if(operator !== undefined && !num2.includes('.')){
        num2.push('.')
        current.textContent = num2.join("")
    }else return
 }; 
document.getElementById("decimal").addEventListener("click", () => {
    appendDecimal();
});
equals.addEventListener("click", () => {
result = operate(num1,operator,num2);
if (result == Infinity) {
    alert('WARNING! Number too large');
}; 
let secondNum = num2.join("");
num1 = [result];
num2 = []
operator = undefined;
current.textContent = Number(result.toFixed(2));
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

