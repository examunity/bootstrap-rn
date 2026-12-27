import type { DeclarationNode } from '../../transform';
import InputStream from '../InputStream';
import isIdent from '../isIdent';
import isWhitespace from '../isWhitespace';
import readValue from './value';

const declaration = {
  locate(input: InputStream) {
    const char = input.peek();
    return typeof char === 'string' && /[a-z_]/i.test(char);
  },
  read(input: InputStream) {
    // Parse name.
    const name = input.charsWhile(isIdent);

    // Parse whitespaces, separator
    input.charsWhile(isWhitespace);
    input.read(':');
    input.charsWhile(isWhitespace, true);

    // Parse value.
    const value = readValue(input, (char) => char === ';' || char === '}');

    if (input.peek() === ';') {
      input.read(';');
    }

    return {
      type: 'declaration',
      name,
      value,
    } as DeclarationNode;
  },
};

export default declaration;
