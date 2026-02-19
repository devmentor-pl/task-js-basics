function Calculator() {
	this.actions = ['+', '-', '*', '/', '^'];
	this.history = [];
}

Calculator.prototype.isCorrectAction = function (action) {
	return this.actions.includes(action);
};

Calculator.prototype.getHistoryAsString = function () {
	return this.history.join('\n');
};

Calculator.prototype.convertToNumber = function (num1, num2) {
	const a = Number(num1);
	const b = Number(num2);

	if (isNaN(a) || isNaN(b)) {
		alert('Podaj poprawne wartości liczbowe');
		return null;
	}

	return [a, b];
};

Calculator.prototype.calculateResult = function (num1, num2, operator, operationFunction) {
	const numbers = this.convertToNumber(num1, num2);
	if (!numbers) return;

	const [a, b] = numbers;
	const result = operationFunction(a, b);

	this.history.push(`${a} ${operator} ${b} = ${result}`);
	return result;
};

Calculator.prototype.add = function (num1, num2) {
	return this.calculateResult(num1, num2, '+', (a, b) => a + b);
};

Calculator.prototype.subtract = function (num1, num2) {
	return this.calculateResult(num1, num2, '-', (a, b) => a - b);
};

Calculator.prototype.multiply = function (num1, num2) {
	return this.calculateResult(num1, num2, '*', (a, b) => a * b);
};

Calculator.prototype.divide = function (num1, num2) {
	return this.calculateResult(num1, num2, '/', (a, b) => a / b);
};

Calculator.prototype.power = function (num1, num2) {
	return this.calculateResult(num1, num2, '^', (a, b) => {
		let i = 0;
		let result = 1;

		while (i < b) {
			result *= a;
			i++;
		}
		return result;
	});
};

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

		switch (action) {
			case '+':
				calc.add(number1, number2);
				break;
			case '-':
				calc.subtract(number1, number2);
				break;
			case '*':
				calc.multiply(number1, number2);
				break;
			case '/':
				calc.divide(number1, number2);
				break;
			case '^':
				calc.power(number1, number2);
				break;
		}
	}
} while (isCorrectAction);
