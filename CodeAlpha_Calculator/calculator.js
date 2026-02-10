class Calculator {
    constructor() {
        this.previousOperandElement = document.getElementById('previous-operand');
        this.currentOperandElement = document.getElementById('current-operand');
        this.clear();
        this.setupEventListeners();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === '0') return;
        
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }

        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else if (number === '.' && !this.currentOperand.includes('.')) {
            this.currentOperand += number;
        } else if (number !== '.') {
            // Limit the length of the number to prevent overflow
            if (this.currentOperand.length < 15) {
                this.currentOperand += number;
            }
        }
        
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '' && this.operation !== undefined) {
            this.compute();
        }
        
        // Convert HTML action names to mathematical symbols
        switch (operation) {
            case 'add':
                this.operation = '+';
                break;
            case 'subtract':
                this.operation = '-';
                break;
            case 'multiply':
                this.operation = '*';
                break;
            case 'divide':
                this.operation = '/';
                break;
            default:
                this.operation = operation;
        }
        
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current) || this.currentOperand === '') return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
            case '−':
                computation = prev - current;
                break;
            case '*':
            case '×':
                computation = prev * current;
                break;
            case '/':
            case '÷':
                if (current === 0) {
                    this.showError('Cannot divide by zero');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        // Handle very large or small numbers
        if (Math.abs(computation) > 1e10) {
            this.currentOperand = computation.toExponential(4);
        } else if (Math.abs(computation) < 1e-10 && computation !== 0) {
            this.currentOperand = computation.toExponential(4);
        } else {
            this.currentOperand = this.roundNumber(computation);
        }

        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    // Scientific functions
    sqrt() {
        const current = parseFloat(this.currentOperand);
        if (current < 0) {
            this.showError('Cannot calculate square root of negative number');
            return;
        }
        this.currentOperand = this.roundNumber(Math.sqrt(current));
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    square() {
        const current = parseFloat(this.currentOperand);
        const result = current * current;
        
        if (Math.abs(result) > 1e10) {
            this.currentOperand = result.toExponential(4);
        } else {
            this.currentOperand = this.roundNumber(result);
        }
        
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    reciprocal() {
        const current = parseFloat(this.currentOperand);
        if (current === 0) {
            this.showError('Cannot calculate reciprocal of zero');
            return;
        }
        this.currentOperand = this.roundNumber(1 / current);
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    percent() {
        const current = parseFloat(this.currentOperand);
        this.currentOperand = this.roundNumber(current / 100);
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    negate() {
        if (this.currentOperand === '0') return;
        
        if (this.currentOperand.startsWith('-')) {
            this.currentOperand = this.currentOperand.slice(1);
        } else {
            this.currentOperand = '-' + this.currentOperand;
        }
        this.updateDisplay();
    }

    roundNumber(num) {
        // Round to 10 decimal places to avoid floating point precision issues
        return Math.round(num * 1e10) / 1e10;
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            let operationSymbol = this.operation;
            // Convert to display symbols
            switch (this.operation) {
                case '*': operationSymbol = '×'; break;
                case '/': operationSymbol = '÷'; break;
                case '-': operationSymbol = '−'; break;
            }
            this.previousOperandElement.textContent = 
                `${this.getDisplayNumber(this.previousOperand)} ${operationSymbol}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }

    showError(message) {
        this.currentOperandElement.textContent = message;
        this.currentOperandElement.classList.add('error-shake');
        
        setTimeout(() => {
            this.clear();
            this.currentOperandElement.classList.remove('error-shake');
        }, 2000);
    }

    setupEventListeners() {
        // Button clicks
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', () => {
                this.handleButtonClick(button);
            });
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
    }

    handleButtonClick(button) {
        // Add visual feedback
        button.classList.add('fade-in');
        setTimeout(() => button.classList.remove('fade-in'), 300);

        if (button.dataset.number) {
            this.appendNumber(button.dataset.number);
        } else if (button.dataset.action) {
            switch (button.dataset.action) {
                case 'clear':
                    this.clear();
                    break;
                case 'delete':
                    this.delete();
                    break;
                case 'equals':
                    this.compute();
                    break;
                case 'sqrt':
                    this.sqrt();
                    break;
                case 'square':
                    this.square();
                    break;
                case 'reciprocal':
                    this.reciprocal();
                    break;
                case 'percent':
                    this.percent();
                    break;
                case 'negate':
                    this.negate();
                    break;
                case 'decimal':
                    this.appendNumber('.');
                    break;
                default:
                    this.chooseOperation(button.dataset.action);
            }
        }
    }

    handleKeyPress(e) {
        e.preventDefault();
        
        // Numbers
        if (e.key >= '0' && e.key <= '9') {
            this.appendNumber(e.key);
        }
        
        // Operations
        switch (e.key) {
            case '+':
                this.chooseOperation('+');
                break;
            case '-':
                this.chooseOperation('-');
                break;
            case '*':
                this.chooseOperation('*');
                break;
            case '/':
                this.chooseOperation('/');
                break;
            case 'Enter':
            case '=':
                this.compute();
                break;
            case 'Escape':
                this.clear();
                break;
            case 'Backspace':
                this.delete();
                break;
            case '.':
                this.appendNumber('.');
                break;
            case '%':
                this.percent();
                break;
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});

// Add smooth scroll behavior for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Prevent zoom on double tap for mobile
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
});

let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);
