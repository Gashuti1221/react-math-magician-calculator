import operate from './operate';

export default function calculate(data, buttonName) {
  let { total, next, operation } = data;

  // Clear all
  if (buttonName === 'AC') {
    return { total: null, next: null, operation: null };
  }

  // Change sign
  if (buttonName === '+/-') {
    if (next) {
      next = (-1 * parseFloat(next)).toString();
    } else if (total) {
      total = (-1 * parseFloat(total)).toString();
    }
    return { total, next, operation };
  }

  // Handle percentage
  if (buttonName === '%') {
    if (next && operation) {
      const result = operate(total, next, operation);
      return { total: operate(result, '100', '÷'), next: null, operation: null };
    }
    if (next) {
      return { total, next: operate(next, '100', '÷'), operation };
    }
    if (total) {
      return { total: operate(total, '100', '÷'), next, operation };
    }
  }

  // If a number is pressed
  if (!isNaN(buttonName)) {
    if (operation) {
      if (next) {
        next += buttonName;
      } else {
        next = buttonName;
      }
    } else {
      if (next) {
        next += buttonName;
        total = null; // Reset total when typing a new number without op
      } else {
        next = buttonName;
      }
    }
    return { total, next, operation };
  }

  // Handle decimal point
  if (buttonName === '.') {
    if (next) {
      if (!next.includes('.')) {
        next += '.';
      }
    } else {
      next = '0.';
    }
    return { total, next, operation };
  }

  // Handle equals
  if (buttonName === '=') {
    if (next && operation) {
      total = operate(total, next, operation);
      next = null;
      operation = null;
    }
    return { total, next, operation };
  }

  // Handle operations (+, -, x, ÷)
  if (operation && next) {
    total = operate(total, next, operation);
    next = null;
    operation = buttonName;
    return { total, next, operation };
  }

  if (!operation) {
    operation = buttonName;
    total = next;
    next = null;
  }

  return { total, next, operation };
}
