const firstInput = document.getElementById('first');
const secondInput = document.getElementById('second');
const resultField = document.getElementById('result');

function addition(a, b) { return a + b; }
function subtraction(a, b) { return a - b; }
function multiplication(a, b) { return a * b; }
function division(a, b) {
  if (b === 0) { throw new Error('Cannot divide by zero.'); }
  return a / b;
}
function calculate(operation) {
  if (firstInput.value.trim() === '' || secondInput.value.trim() === '') {
    resultField.textContent = 'Please enter both numbers.';
    return;
  }
  const a = Number(firstInput.value);
  const b = Number(secondInput.value);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    resultField.textContent = 'Please enter valid numbers.';
    return;
  }
  try {
    const answer = operation(a, b);
    resultField.textContent = Number.isFinite(answer) ? `Result: ${answer}` : 'Result is too large.';
  } catch (error) {
    resultField.textContent = error.message;
  }
}
document.getElementById('add').addEventListener('click', () => calculate(addition));
document.getElementById('subtract').addEventListener('click', () => calculate(subtraction));
document.getElementById('multiply').addEventListener('click', () => calculate(multiplication));
document.getElementById('divide').addEventListener('click', () => calculate(division));
