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

    if (!Number.isNaN(subNumb1) && !Number.isNaN(subNumb2)) {
        const subResult = subNumb1 - subNumb2;
        this.history.push(subNumb1 + ' - ' + subNumb2 + ' = ' + subResult);
    }
}

Calculator.prototype.multiply = function (multiNum1, multiNum2) {
    const multiNumb1 = parseFloat(multiNum1);
    const multiNumb2 = parseFloat(multiNum2);

    if (!Number.isNaN(multiNumb1) && !Number.isNaN(multiNumb2)) {
        const multiResult = multiNumb1 * multiNumb2
        this.history.push(multiNumb1 + ' * ' + multiNumb2 + ' = ' + multiResult);
    }
}

Calculator.prototype.divide = function (divNum1, divNum2) {
    const divNumb1 = parseFloat(divNum1);
    const divNumb2 = parseFloat(divNum2);

    if (divNumb2 === 0) {
        return alert('Podaj wartość większą niż 0');
    }
    else if (!Number.isNaN(divNumb1) && !Number.isNaN(divNumb2)) {
        const divResult = divNumb1 / divNumb2;
        this.history.push(divNumb1 + ' / ' + divNumb2 + ' = ' + divResult);
    }
}

Calculator.prototype.power = function (powNum1, powNum2) {
    const powNumb1 = parseFloat(powNum1);
    const powNumb2 = parseFloat(powNum2);

    if (powNumb1 === 0 || powNumb2 === 0) {
        return alert('Podaj wartość większą niż 0');
    }
    else if (!Number.isNaN(powNumb1) && !Number.isNaN(powNumb2)) {
        let powResult = 1;
        let i = 1;
        let expression = '';

        if (powNumb1 > 0 && powNumb2 > 0) {
            while (i <= powNumb2) {
                if (i < powNumb2) {
                    expression += powNumb1 + ' * ';
                } else { expression += powNumb1 }
                powResult *= powNumb1;
                i++;
            }
            this.history.push(expression + ' = ' + powResult);
        }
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
        if (action === '-') {
            calc.subtract(number1, number2);
        }
        if (action === '*') {
            calc.multiply(number1, number2);
        }
        if (action === '/') {
            calc.divide(number1, number2);
        }
        if (action === '^') {
            calc.power(number1, number2);
        }
    }

} while (calc.isCorrectAction(action));