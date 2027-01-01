function Calculator() {
    this.actions = ['+', '-', '*', '/', '^'];
    this.history = [];
}

Calculator.prototype.isCorrectAction = function (action) {
    return this.actions.includes(action);
}

Calculator.prototype.getHistoryAsString = function () {
    return this.history.join('\n');
}

Calculator.prototype.add = function (addNum1, addNum2) {
    const addNumb1 = parseFloat(addNum1);
    const addNumb2 = parseFloat(addNum2);

    if (!Number.isNaN(addNumb1) && !Number.isNaN(addNumb2)) {
        const addResult = addNumb1 + addNumb2;
       this.history.push(addNumb1 + ' + ' + addNumb2 + ' = ' + addResult);
    }
}

Calculator.prototype.subtract = function (subNum1, subNum2) {
    const subNumb1 = parseFloat(subNum1);
    const subNumb2 = parseFloat(subNum2);

    if(!Number.isNaN(subNumb1) && !Number.isNaN(subNumb2)) {
        const subResult = subNum1 - subNum2;
        this.history.push(subNumb1 + ' - ' + subNumb2 + ' = ' + subResult);
    }
}

const calc = new Calculator();
let action, promptContent, isCorrectAction, number1, number2;
do {
    promptContent = 'Podaj jaką operację chcesz wykonać (+, -, *, /, ^) i potwierdź. \n'; // \n - znak nowej linii
    promptContent += 'Jeśli chcesz zrezygnować wciśnij Anuluj. \n';
    promptContent += 'Lista poprzednich operacji: \n' + calc.getHistoryAsString();

    action = prompt(promptContent);
    isCorrectAction = calc.isCorrectAction(action);
    if (isCorrectAction) {
        number1 = prompt('Podaj liczbę nr 1');
        number2 = prompt('Podaj liczbę nr 2');

        if (action === '+') {
            calc.add(number1, number2);
        }
        if(action === '-') {
            calc.subtract(number1, number2);
        }
    }

} while (calc.isCorrectAction(action));