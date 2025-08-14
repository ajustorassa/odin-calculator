document.addEventListener('DOMContentLoaded', () => {

    let number1 = null;
    let operator = null;
    let number2 = null;

    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        return a / b;
    }

    function percent(a, b) {
        return (a / 100) * b;
    }

    function operate(a, op, b) {
        switch(op) {
            case "+": return add(a, b);
            case "-": return subtract(a, b);
            case "*": return multiply(a, b);
            case "%": return percent(a, b);
            case "/": return b === 0 ? "Error" : divide(a, b);
            default: return b;
        }
    }

    function populateDisplay() {
        
        var buttons = document.querySelectorAll(".button");
        var display = document.querySelector(".display");

        buttons.forEach(function(button) {
            button.addEventListener("click", function() {
                const value = this.innerHTML;
                const currentDisplay = display.innerHTML;

                if (currentDisplay.length > 22) return;

                if (value === "C" ) {
                    display.innerHTML = "0";
                    number1 = null;
                    number2 = null;
                    operator = null;
                    return;
                }

                if (currentDisplay === "0" && value !== "0" && !["+", "-", "*", "/", "%"].includes(value)) {
                    display.innerHTML = "";
                }

                if (["+", "-", "*", "/", "%"].includes(value)) {
                    if (number1 === null && currentDisplay !== "0") {
                        number1 = parseFloat(currentDisplay);
                    }
                    operator = value;
                    display.innerHTML = "0";
                    return;
                }

                if (value === "=") {
                    if (number1 !== null && operator && currentDisplay !== "0") {
                        number2 = parseFloat(currentDisplay);
                        const result = operate(number1, operator, number2);

                        display.innerHTML = result.toString().length > 22 
                            ? result.toFixed(10) 
                            : result;
                            number1 = result;
                            operator = null;
                    }
                    return;
                }

            display.innerHTML += value;

            });
        });
    }
    
    populateDisplay();

});
