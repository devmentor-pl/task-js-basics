
# JavaScript Calculator

A simple calculator built with Vanilla JavaScript as part of my learning journey with DevMentor. The main purpose of this project was to practice JavaScript fundamentals, constructors, prototypes and code refactoring.

**Main features**:
- Addition, subtraction, multiplication and division.
- Exponentiation using a while loop.
- Operation history.
- Basic input validation.
- Division by zero protection.
- User interaction through prompt and alert.

&nbsp;

##  Technologies

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

&nbsp;

##  Installation

Clone the repository and open the `index.html` file in your browser.

No additional dependencies are required.

&nbsp;

##  Solutions provided in the project

### Number conversion

I created a reusable method to convert user input into numbers and reduce code duplication.

```js
Calculator.prototype.convertNumbers = function (num1, num2) {
    return [parseFloat(num1), parseFloat(num2)];
}
```

### Number validation

I extracted repeated validation logic into a separate method.

```js
Calculator.prototype.areValidNumbers = function (numbers) {
    return !Number.isNaN(numbers[0]) && !Number.isNaN(numbers[1]);
}
```

### Operation history

I created a shared method responsible for formatting and storing completed calculations.

```js
Calculator.prototype.addToHistory = function (numbers, action, result) {
    this.history.push(numbers[0] + ' ' + action + ' ' + numbers[1] + ' = ' + result);
}
```

### Code refactoring

I improved code readability by extracting reusable methods, reducing code duplication and unifying variable names.

I also used prototypes to share methods between Calculator instances.

&nbsp;

##  Conclusions for future projects

I would like to improve:

- Input validation and error handling.
- Support for additional exponentiation cases.
- User interface instead of browser prompts.
- Code organization and reusability.

This project helped me better understand constructors, prototypes, local scope, function parameters and the importance of refactoring.

&nbsp;

##  Feel free to contact me

[GitHub](https://github.com/michalmzagdanski) | [LinkedIn](https://www.linkedin.com/in/micha%C5%82-zagda%C5%84ski-a4b415447/)

&nbsp;

##  Thanks / Special thanks / Credits

Thanks to my [Mentor - devmentor.pl](https://devmentor.pl/) – for providing me with this task and supporting my JavaScript learning journey.
