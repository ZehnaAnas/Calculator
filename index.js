
let currentInput = '';
let previousInput = '';
let operator ='';

function appendNumber(num) {
    currentInput += num
    document.querySelector('.input-screen').value=`${previousInput} ${operator} ${currentInput}`

}

function appendOperations(operation){
    if (currentInput === ''){
        return
    }
    if (previousInput != ''){
        calculate()
    }
    operator = operation
    previousInput = currentInput;
    currentInput = '';
    document.querySelector('.input-screen').value=`${previousInput} ${operator}`
}

function calculate(){
    prev = Number(previousInput)
    current = Number(currentInput)

    if (operator === "+"){
       total = prev + current
    }
    if (operator === "-"){
       total = prev - current
    }
    if (operator === "*"){
       total = prev * current
    }
    if (operator === "/"){
       total = prev / current
    }
    
    document.querySelector('.input-screen').value = `${previousInput} ${operator} ${currentInput} = ${total}`
}

function clear(){
    previousInput = " ";
    currentInput = " ";
    operator = " ";
    document.querySelector('.input-screen').value = ' ';
};
