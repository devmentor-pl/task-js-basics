function Calculator() {
    this.actions = ['+', '-', '*', '/', '^'];
    this.history = [];
}

Calculator.prototype.isCorrectAction = function(action) {
    return this.actions.includes(action);
}

Calculator.prototype.getHistoryAsString = function() {
    return this.history.join('\n');
}

Calculator.prototype.add = function(operator, num1, num2) {
    // 1. zamień wartości przekazane przez parametr na typ number
    // 2. sprawdź czy są one poprawne
    // 3. jeśli tak to wykonaj działanie i zapisz jego resultat
    // 4. dodaj do historii operacji to działanie w fomie: 1 + 1 = 2
    return this.operators(operator, num1, num2);
}

Calculator.prototype.substract = function(operator, num1, num2) {
    return this.operators(operator, num1, num2);
}

Calculator.prototype.multiply = function(operator, num1, num2) {
    return this.operators(operator, num1, num2);
}

Calculator.prototype.divide = function(operator, num1, num2) {
    return this.operators(operator, num1, num2);
}

Calculator.prototype.power = function(operator, num1, num2) {
    return this.operators(operator, num1, num2);
}

// refactoring
Calculator.prototype.operators = function(operator, num1, num2) {
    const number1 = parseInt(num1);
    const number2 = parseInt(num2);
    let sum;
    
    if(Number.isNaN(number1) || Number.isNaN(number2)) {
        return null;
    }

    switch(operator) {
        case '+':
            sum = number1 + number2;
        break;
        case '-':
            sum = number1 - number2;
        break;
        case '*':
            sum = number1 * number2;
        break;
        case '/':
            if(number2 === 0) {
                return null;
            }
            sum = number1 / number2;
        break;
        case '^':
            sum = 1;
            for(let i=0; i<number2; i++){
                sum *= number1;
            }
        break;
        default: 
            return 'nieznany operator';
    }

    const history = `${number1} ${operator} ${number2} = ${sum}` 
    this.history.push(history);
    return sum;
}

const calc = new Calculator();
let action, promptContent, isCorrectAction, number1, number2;
do { 
    promptContent = 'Podaj jaką operację chcesz wykonać (+, -, *, /, ^) i potwierdź. \n'; // \n - znak nowej linii
    promptContent += 'Jeśli chcesz zrezygnować wciśnij Anuluj. \n';
    promptContent += 'Lista poprzednich operacji: \n' + calc.getHistoryAsString();

    action = prompt(promptContent);
    isCorrectAction = calc.isCorrectAction(action);
    if(isCorrectAction) {
        number1 = prompt('Podaj liczbę nr 1');
        number2 = prompt('Podaj liczbę nr 2');

        if(action === '+') {
            calc.add(action, number1, number2);
        }

        if(action === '-') {
            calc.substract(action, number1, number2);
        }

        if(action === '*') {
            calc.multiply(action, number1, number2);
        }

        if(action === '/') {
            calc.divide(action, number1, number2);
        }

        if(action === '^') {
            calc.power(action, number1, number2);
        }
    }
    
} while(calc.isCorrectAction(action));

console.log(calc);