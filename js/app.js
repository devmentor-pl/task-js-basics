function Calculator() {
	this.operations = {
		'+': (a, b) => a + b,
		'-': (a, b) => a - b,
		'*': (a, b) => a * b,
		'/': (a, b) => a / b,
		'^': (a, b) => {
			let result = 1;
			for (let i = 0; i < b; i++) {
				result *= a;
			}
			return result;
		},
	};

	this.history = [];
}

Calculator.prototype.isCorrectAction = function (action) {
	return action in this.operations;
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

Calculator.prototype.calculateResult = function (num1, num2, operator) {
	const numbers = this.convertToNumber(num1, num2);
	if (!numbers) return;

	const [a, b] = numbers;

	const result = this.operations[operator](a, b);

	this.history.push(`${a} ${operator} ${b} = ${result}`);
	return result;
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

		calc.calculateResult(number1, number2, action);
	}
} while (isCorrectAction);
