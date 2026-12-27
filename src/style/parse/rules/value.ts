import InputStream, { Char } from '../InputStream';
import isIdent from '../isIdent';

// Reads a value with variables and functions up to the end, which is checked
// with the number of open parentheses.
export default function readValue(
  input: InputStream,
  isEnd: (char: Char, depth: number) => boolean,
) {
  const value: unknown[] = [];
  let depth = 0;

  const continues = (char: Char) => {
    if (
      typeof char === 'function' ||
      char === '$' ||
      char === '' ||
      isEnd(char, depth)
    ) {
      return false;
    }

    if (char === '(') {
      depth += 1;
    } else if (char === ')') {
      depth -= 1;
    }

    return true;
  };

  do {
    // Add function to resolve variable.
    if (input.peek() === '$') {
      input.read('$');

      const variableName = input.charsWhile(isIdent);

      value.push((variables: Record<string, string>) => {
        if (variables[variableName] === undefined) {
          throw new Error(`Variable $${variableName} is not defined.`);
        }

        return variables[variableName];
      });
    }

    // Add function.
    if (typeof input.peek() === 'function') {
      value.push(input.read());
    }

    const part = input.charsWhile(continues, true);

    if (part.length > 0) {
      value.push(part);
    }
  } while (input.peek() === '$' || typeof input.peek() === 'function');

  return value;
}
