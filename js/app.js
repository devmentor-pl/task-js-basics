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

// Pomocnicza funkcja walidacji (zwraca Number albo null)
Calculator.prototype._toNumberOrNull = function(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

Calculator.prototype.add = function(num1, num2) {
    let a = this._toNumberOrNull(num1);
    let b = this._toNumberOrNull(num2);

    if (a === null || b === null) {
        alert('Nieprawidłowe liczby. Operacja dodawania przerwana.');
        return null;
    }

    let result = a + b;
    const record = `${a} + ${b} = ${result}`;
    this.history.push(record);

    alert(record);
    return result;
}

Calculator.prototype.subtract = function(num1, num2) {
    let a = this._toNumberOrNull(num1);
    let b = this._toNumberOrNull(num2);
    if (a === null || b === null) {
        alert('Nieprawidłowe liczby. Operacja odejmowania przerwana.');
        return null;
    }
    let result = a - b;
    const record = a + ' - ' + b + ' = ' + result;
    this.history.push(record);
    alert(record);
    return result;
}

Calculator.prototype.multiply = function(num1, num2) {
    let a = this._toNumberOrNull(num1);
    let b = this._toNumberOrNull(num2);
    if (a === null || b === null) {
        alert('Nieprawidłowe liczby. Operacja mnożenia przerwana.');
        return null;
    }
    let result = a * b;
    const record = a + ' * ' + b + ' = ' + result;
    this.history.push(record);
    alert(record);
    return result;
}

Calculator.prototype.divide = function(num1, num2) {
    let a = this._toNumberOrNull(num1);
    let b = this._toNumberOrNull(num2);
    if (a === null || b === null) {
        alert('Nieprawidłowe liczby. Operacja dzielenia przerwana.');
        return null;
    }
    if (b === 0) {
        alert('Błąd: próbujesz dzielić przez 0. Operacja przerwana.');
        return null;
    }
    let result = a / b;
    const record = a + ' / ' + b + ' = ' + result;
    this.history.push(record);
    alert(record);
    return result;
}

Calculator.prototype.pow = function(base, exponent) {
    let a = this._toNumberOrNull(base);
    let b = this._toNumberOrNull(exponent);

    if (a === null || b === null) {
        alert('Nieprawidłowe liczby. Operacja potęgowania przerwana.');
        return null;
    }

    if (!Number.isInteger(b)) {
        alert('Wykładnik musi być liczbą całkowitą (w tej wersji). Operacja przerwana.');
        return null;
    }

    if (a === 0 && b < 0) {
        alert('Błąd: 0 podniesione do ujemnej potęgi jest niedozwolone (dzielenie przez 0).');
        return null;
    }

    const absExp = Math.abs(b);
    let result = 1;
    for (let i = 0; i < absExp; i++) {
        result *= a;
    }
    if (b < 0) result = 1 / result;

    const record = a + ' ^ ' + b + ' = ' + result;
    this.history.push(record);
    alert(record);
    return result;
}

/* ————— interakcja z użytkownikiem ————— */
const calc = new Calculator();
let action, promptContent, isCorrectAction, number1, number2;
do { 
    promptContent = 'Podaj jaką operację chcesz wykonać (+, -, *, /, ^) i potwierdź. \n';
    promptContent += 'Jeśli chcesz zrezygnować wciśnij Anuluj. \n';
    promptContent += 'Lista poprzednich operacji: \n' + calc.getHistoryAsString();

    action = prompt(promptContent);
    isCorrectAction = calc.isCorrectAction(action);

    if(isCorrectAction) {
        number1 = prompt('Podaj liczbę nr 1');
        if (number1 === null) break;

        number2 = prompt('Podaj liczbę nr 2');
        if (number2 === null) break;

        switch(action) {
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
                calc.pow(number1, number2);
                break;
        }
    } else {
        if (action !== null) {
            alert('Nieznana operacja. Program zostanie zakończony.');
        }
    }
    
} while(calc.isCorrectAction(action));
