const operators = {
    divide: (a,b) => a/b,
    multiply: (a,b) => a * b,
    subtract: (a,b) => a - b,
    add: (a,b) => a + b,
};

let num1 = ""
let operator 
let num2 = ""
let oldOperator
let result

function operate(num1,operator,num2){
    num1 = +num1;
    num2 = +num2;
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
        if(current.textContent == '0'&& digit.textContent == '0') {return}
        if (operator == undefined) {
      num1 += (digit.textContent);
    current.textContent = num1;
    } else if (operator !== undefined) {
        num2 += (digit.textContent);
        current.textContent = num2;
    }if (result !== undefined && operator == undefined) {
        num1 = ''
        result = undefined
        num1 += (digit.textContent);
        current.textContent = num1;
    }
    });
});

document.getElementById("operators").addEventListener("click", (event) => {
 let btn = event.target;
 if(!btn.matches('button')) return; 
  let operatorChoice = btn.dataset.operator
if(operators[operatorChoice] && num2 == '' && num1 !== '') {
    operator = operators[operatorChoice];
    oldOperator = operator;
    let numOne = Number(num1).toFixed(2);
     last.textContent = `${Number(numOne)} ${btn.textContent}`;
    };
if (operator !== undefined && num2 !== '' && result == undefined) {
    newResult = operate(num1,oldOperator,num2);
    if (newResult == Infinity) {
   return alert('WARNING! Cannot divide by zero!');
};
    num2 = '';
    num1 = newResult; 
    operator = operators[operatorChoice];
    last.textContent = `${Number(newResult.toFixed(2))} ${btn.textContent}`;
    };
 
 }); 
 function appendDecimal(){
    if (operator == undefined && !num1.includes('.')){
        if (num1 == '') {num1 = '0'};
        num1 += '.';
        current.textContent = num1;
    }else if(operator !== undefined && !num2.includes('.')){
        if (num2 == ''){num2 = '0'}
        num2 += '.';
        current.textContent = num2;
    } else return;
 }; 
document.getElementById("decimal").addEventListener("click", () => {
    appendDecimal();
});

equals.addEventListener("click", () => {
result = operate(num1,operator,num2);
if (result == Infinity) {
   return alert('WARNING! Cannot divide by zero!');
    
}; 
let secondNum = num2;
num1 = `${result}`;
num2 = ''
operator = undefined;
current.textContent = Number(result.toFixed(2));
last.textContent += ` ${secondNum} =`
}); 

clear.addEventListener("click", () => {
    num1 = '';
    num2 = '';
    operator = undefined; 
    current.textContent = 0;
    last.textContent = '';
});

deleteItem.addEventListener("click", () => {
    if (num2 !== '') {
        num2 = num2.slice(0,-1);
        current.textContent = num2;
    } else if (operator !== undefined && num2 == '') {
        operator = undefined 
        current.textContent = num1
        last.textContent = ''
    } else if (operator == undefined) {
        num1 = num1.slice(0,-1);
        current.textContent = num1;
    } if (num1 == '') {
        current.textContent = "0"
    }
});

