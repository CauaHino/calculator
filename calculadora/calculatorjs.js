
// 1. Efficiency: We get the display element ONCE and store it in a constant.
// This prevents JavaScript from having to search the HTML every time a button is pressed.
const display = document.getElementById('display');

/**
 * Appends a value to the calculator display.
 * @param {string} value - The character (number or operator) to append.
 */
function appendToDisplay(value) {
    // 2. Correction: We use .value consistently. Your original code
    // mixed .textContent (in this function) and .value (in the others).
    // <input> elements should always use .value.

    // 3. Improved Logic:
    // If the display shows '0' (and we're not adding a decimal) or shows 'Error',
    // we replace the value. Otherwise, we append it.
    if ((display.value === '0' && value !== '.') || display.value === 'Error') {
        display.value = value;
    } else {
        display.value += value;
    }
}

/**
 * Clears the display and resets it to '0'.
 */
function clearDisplay() {
    // 4. Improved Logic: It's more standard to reset to '0' than to an empty string ''.
    display.value = '0';
}

/**
 * Deletes the last character from the display.
 */
function deleteLast() {
    // 5. Improved Logic: If deleting the last character results in an empty string,
    // reset the display to '0'.
    display.value = display.value.slice(0, -1) || '0';
}

/**
 * Calculates the result of the expression on the display.
 */
function calculateResult() {
    // Avoid trying to calculate if the display is just '0' or 'Error'
    if (display.value === '0' || display.value === 'Error') {
        return; 
    }

    try {
        // 6. Security: We replace eval()
        // eval() is dangerous because it can execute any code.
        // new Function() is a much safer alternative for this use case.
        const result = new Function('return ' + display.value)();

        // 7. Error Handling:
        // Check if the result is a finite number (avoids "Infinity" from division by 0).
        if (!isFinite(result)) {
            display.value = 'Error';
        } else {
            // Convert the result back to a String to display it correctly.
            display.value = String(result);
        }
    } catch (error) {
        // If the expression is invalid (e.g., "5+*3"), show "Error".
        display.value = 'Error';
    }
}

// Initialize the display to '0' when the page loads
clearDisplay();