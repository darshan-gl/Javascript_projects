const display = document.getElementById('display');

function appendValue(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function calculate() {
    try {
        let result = display.innerText.replace(/×/g, '*').replace(/÷/g, '/');
        display.innerText = eval(result) || "0";
    } catch {
        display.innerText = "Error";
    }
}

function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = "0";
    }
}

// Basic keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key >= '0' && e.key <= '9') {
        appendValue(e.key);
    }
    if (e.key === '+') {
        appendValue('+');
    }
    if (e.key === '-') {
        appendValue('-');
    }
    if (e.key === '*') {
        appendValue('×');
    }
    if (e.key === '/') {
        e.preventDefault();
        appendValue('÷');
    }
    if (e.key === '.') {
        appendValue('.');
    }
    if (e.key === 'Enter') {
        calculate();
    }
    if (e.key === 'Escape') {
        clearDisplay();
    }
    if (e.key === 'Backspace') {
        deleteLast();
    }
}); 