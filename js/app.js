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

Calculator.prototype.convertNumbers = function (num1, num2) {
    return [parseFloat(num1), parseFloat(num2)];
}

Calculator.prototype.areValidNumbers = function (numbers) {
    return !Number.isNaN(numbers[0]) && !Number.isNaN(numbers[1]);
}
Calculator.prototype.addToHistory = function (numbers, action, result) {
    this.history.push(numbers[0] + ' ' + action + ' ' + numbers[1] + ' = ' + result);
}

Calculator.prototype.add = function (addNum1, addNum2) {
    const addNumbers = this.convertNumbers(addNum1, addNum2);

    if (this.areValidNumbers(addNumbers)) {
        const addResult = addNumbers[0] + addNumbers[1];
        this.addToHistory(addNumbers, '+', addResult);
    }
}

Calculator.prototype.subtract = function (subNum1, subNum2) {
    const subNumbers = this.convertNumbers(subNum1, subNum2);

    if (this.areValidNumbers(subNumbers)) {
        const subResult = subNumbers[0] - subNumbers[1];
        this.addToHistory(subNumbers, '-', subResult);
    }
}

Calculator.prototype.multiply = function (multiNum1, multiNum2) {
    const multiNumbers = this.convertNumbers(multiNum1, multiNum2);

    if (this.areValidNumbers(multiNumbers)) {
        const multiResult = multiNumbers[0] * multiNumbers[1]
        this.addToHistory(multiNumbers, '*', multiResult);
    }
}

Calculator.prototype.divide = function (divNum1, divNum2) {
    const divNumbers = this.convertNumbers(divNum1, divNum2);

    if (divNumbers[1] === 0) {
        return alert('Podaj wartość większą niż 0');
    }
    else if (this.areValidNumbers(divNumbers)) {
        const divResult = divNumbers[0] / divNumbers[1];
        this.addToHistory(divNumbers, '/', divResult);
    }
}

Calculator.prototype.power = function (powNum1, powNum2) {
    const powNumbers = this.convertNumbers(powNum1, powNum2);

    if (powNumbers[0] === 0 || powNumbers[1] === 0) {
        return alert('Podaj wartość większą niż 0');
    }
    else if (this.areValidNumbers(powNumbers)) {
        let powResult = 1;
        let i = 1;
        let expression = '';

        if (powNumbers[0] > 0 && powNumbers[1] > 0) {
            while (i <= powNumbers[1]) {
                if (i < powNumbers[1]) {
                    expression += powNumbers[0] + ' * ';
                } else { expression += powNumbers[0] }
                powResult *= powNumbers[0];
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
