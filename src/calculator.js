#!/usr/bin/env node

/**
 * CLI Calculator
 * Supported operations:
 * - addition (add, +)
 * - subtraction (subtract, sub, -)
 * - multiplication (multiply, mul, *)
 * - division (divide, div, /)
 *
 * Usage (examples):
 *   node src/calculator.js add 2 3
 *   node src/calculator.js multiply 4 5
 *   node src/calculator.js / 10 2
 */

// Arithmetic functions (exported for testing)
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
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

// Export functions
module.exports = { add, subtract, multiply, divide };

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2);

  const usage = () => {
    console.error('Usage: node src/calculator.js <operation> <num1> <num2>');
    console.error('Operations: add(+), subtract(-), multiply(*), divide(/)');
  };

  if (args.length !== 3) {
    usage();
    process.exitCode = 2; // invalid usage
    process.exit(process.exitCode);
  }

  const [opRaw, aRaw, bRaw] = args;
  const op = opRaw.toLowerCase();
  const a = Number(aRaw);
  const b = Number(bRaw);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Error: Both operands must be valid numbers.');
    process.exitCode = 2;
    process.exit(process.exitCode);
  }

  try {
    let result;
    if (op === 'add' || op === '+') {
      result = add(a, b);
    } else if (op === 'subtract' || op === 'sub' || op === '-') {
      result = subtract(a, b);
    } else if (op === 'multiply' || op === 'mul' || op === '*') {
      result = multiply(a, b);
    } else if (op === 'divide' || op === 'div' || op === '/') {
      if (b === 0) {
        console.error('Error: Division by zero');
        process.exitCode = 3; // divide by zero
        process.exit(process.exitCode);
      }
      result = divide(a, b);
    } else {
      console.error(`Unknown operation: ${opRaw}`);
      usage();
      process.exitCode = 2;
      process.exit(process.exitCode);
    }

    // Print result to stdout
    console.log(result);
    process.exitCode = 0;
  } catch (err) {
    console.error('Error:', err.message);
    process.exitCode = 1;
    process.exit(process.exitCode);
  }
}
