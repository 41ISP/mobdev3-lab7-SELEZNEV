const buttons = document.querySelectorAll('.button');
const display = document.querySelector('.display');

let expression = '';
let result = 0;

function onButtonClick(event) {
    const key = event.target.textContent;

    switch (key) {
        case '=':
            calculate();
            break;
        case 'AC':
            clearDisplay();
            break;
        case '%':
            percent();
            break;
        case '+/-':
            toggleSign();
            break;
        default:
            appendValue(key);
    }
}

function calculate() {
    const safeExpr = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-');
    result = eval(safeExpr);
    display.textContent = result;
    expression = String(result);
}

function clearDisplay() {
    expression = '';
    display.textContent = '0';
}

function percent() {
    result = eval(expression) / 100;
    display.textContent = result;
    expression = String(result);
}

function toggleSign() {
    result = -eval(expression);
    display.textContent = result;
    expression = String(result);
}

function appendValue(key) {
    if (display.textContent === '0' && !isNaN(key)) {
        display.textContent = key;
        expression = key;
    } else {
        display.textContent += key;
        expression += key;
    }
}

buttons.forEach(btn => btn.addEventListener('click', onButtonClick));