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

Calculator.prototype.add = function (Num1, Num2) {
    const numbers = this.convertNumbers(Num1, Num2);

    if (this.areValidNumbers(numbers)) {
        const result = numbers[0] + numbers[1];
        this.addToHistory(numbers, '+', result);
    }
}

Calculator.prototype.subtract = function (Num1, Num2) {
    const numbers = this.convertNumbers(Num1, Num2);

    if (this.areValidNumbers(numbers)) {
        const result = numbers[0] - numbers[1];
        this.addToHistory(numbers, '-', result);
    }
}

Calculator.prototype.multiply = function (Num1, Num2) {
    const numbers = this.convertNumbers(Num1, Num2);

    if (this.areValidNumbers(numbers)) {
        const result = numbers[0] * numbers[1]
        this.addToHistory(numbers, '*', result);
    }
}

Calculator.prototype.divide = function (Num1, Num2) {
    const numbers = this.convertNumbers(Num1, Num2);

    if (numbers[1] === 0) {
        return alert('Nie można dzielić przez zero');
    }
    else if (this.areValidNumbers(numbers)) {
        const result = numbers[0] / numbers[1];
        this.addToHistory(numbers, '/', result);
    }
}

Calculator.prototype.power = function (Num1, Num2) {
    const numbers = this.convertNumbers(Num1, Num2);

    if (numbers[0] === 0 || numbers[1] === 0) {
        return alert('Podaj wartość większą niż 0');
    }
    else if (this.areValidNumbers(numbers)) {
        let result = 1;
        let i = 1;
        let expression = '';

        if (numbers[0] > 0 && numbers[1] > 0) {
            while (i <= numbers[1]) {
                if (i < numbers[1]) {
                    expression += numbers[0] + ' * ';
                } else { expression += numbers[0] }
                result *= numbers[0];
                i++;
            }
            this.history.push(expression + ' = ' + result);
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
