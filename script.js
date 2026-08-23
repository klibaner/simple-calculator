let display = document.getElementById('display');

// Append number to display
function appendNumber(number) {
    if (number === '.' && display.value.includes('.')) {
        return;
    }
    display.value += number;
}

// Append operator to display
function appendOperator(operator) {
    if (display.value === '') {
        return;
    }
    // Prevent multiple operators in a row
    const lastChar = display.value[display.value.length - 1];
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        return;
    }
    display.value += operator;
}

// Clear the display
function clearDisplay() {
    display.value = '';
}

// Delete the last character
function deleteLast() {
    display.value = display.value.toString().slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        if (display.value === '') {
            return;
        }
        // Evaluate the expression
        const result = eval(display.value);
        // Handle division by zero
        if (!isFinite(result)) {
            display.value = 'Error';
            return;
        }
        // Round to 10 decimal places to avoid floating point errors
        display.value = Math.round(result * 10000000000) / 10000000000;
    } catch (error) {
        display.value = 'Error';
    }
}

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (/^[0-9.]$/.test(key)) {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === '%') {
        appendOperator('%');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    }
});
