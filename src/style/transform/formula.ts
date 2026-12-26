import { calculate } from '../math';

// A number has at least one digit, so that words like space-evenly don't match.
const number = '(\\d*\\.?\\d+(?:[Ee][+-]?\\d+)?)';
const formulaRE = new RegExp(
  `([+-]+)?${number}(rem|px|%)?\\s*(\\+|-|\\*|%)\\s*([+-]+)?${number}(rem|px|%)?`,
  'g',
);

function formula(value: string) {
  // Naïve approach to calculate simple formulas.
  // TODO: Support more complex formulas including parenthesis.
  return value.replace(
    formulaRE,
    (
      _,
      leftUnary,
      leftNumber,
      leftUnit,
      operator,
      rightUnary,
      rightNumber,
      rightUnit = '',
    ) => {
      const leftValue = `${leftUnary || ''}${leftNumber}${leftUnit || ''}`;
      const rightValue = `${rightUnary || ''}${rightNumber}${rightUnit}`;

      return calculate(leftValue, operator, rightValue);
    },
  );
}

export default formula;
