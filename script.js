const display = document.getElementById('display');
const buttons = document.querySelectorAll('button[data-key]');
const errorDiv = document.getElementById('error');

function clearError() {
  errorDiv.textContent = '';
}

function showError(msg) {
  errorDiv.textContent = msg;
}

function appendValue(val) {
  clearError();
  const parts = display.value.split(/[\+\-\*\/]/);
  if (val === '.' && parts[parts.length - 1].includes('.')) return;
  display.value += val;
}

function clearDisplay() {
  display.value = '';
  clearError();
}

function backspace() {
  display.value = display.value.slice(0, -1);
  clearError();
}

function evaluateExpression() {
  clearError();
  try {
    if (!display.value || /[\+\-\*\/\.]$/.test(display.value)) {
      showError('Incomplete expression');
      return;
    }
    let expr = display.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    if (!/^[0-9+\-*/.]+$/.test(expr)) {
      showError('Invalid characters');
      return;
    }
    const result = eval(expr);
    if (isNaN(result) || !isFinite(result)) {
      showError('Invalid calculation');
      return;
    }
    display.value = result;
  } catch {
    showError('Error');
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const key = button.getAttribute('data-key');
    switch (key) {
      case 'C':
        clearDisplay();
        break;
      case 'Backspace':
        backspace();
        break;
      case '=':
        evaluateExpression();
        break;
      default:
        appendValue(key);
    }
  });
});

document.addEventListener('keydown', event => {
  if ((event.key >= '0' && event.key <= '9') || ['+', '-', '*', '/', '.'].includes(event.key)) {
    appendValue(event.key);
  } else if (event.key === 'Enter' || event.key === '=') {
    evaluateExpression();
  } else if (event.key === 'Backspace') {
    backspace();
  } else if (event.key === 'Escape') {
    clearDisplay();
  }
});
