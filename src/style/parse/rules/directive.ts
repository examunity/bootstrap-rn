import type {
  BlockNode,
  DeclarationNode,
  MixinStyleScope,
} from '../../transform';
import InputStream from '../InputStream';
import isIdent from '../isIdent';
import isWhitespace from '../isWhitespace';
import readValue from './value';

const consumeArgumentSeperator = (input: InputStream) => {
  if (input.peek() !== ',') {
    return false;
  }

  input.read(',');

  return true;
};

// The transition mixin is a declaration instead of a block, e.g.
// "@include transition($btn-transition);".
const readTransition = (input: InputStream) => {
  input.charsWhile(isWhitespace);

  const value = readValue(input, (char, depth) => char === ')' && depth === 0);

  input.read(')');
  input.charsWhile(isWhitespace);
  input.read(';');

  return { type: 'declaration', name: 'transition', value } as DeclarationNode;
};

const directive = {
  locate(input: InputStream) {
    return input.peek() === '@';
  },
  read(input: InputStream, parseBlock: (value: InputStream) => object | null) {
    input.read('@');

    const directiveName = input.charsWhile(isIdent);

    if (directiveName !== 'include') {
      throw new Error('Only @include directive is supported.');
    }

    input.charsWhile(isWhitespace);
    const name = input.charsWhile(isIdent);

    if (name.length === 0) {
      throw new Error('No name.');
    }

    input.charsWhile(isWhitespace);
    input.read('(');

    if (name === 'transition') {
      return readTransition(input);
    }

    const args = [];

    do {
      input.charsWhile(isWhitespace);
      args.push(input.charsWhile(isIdent));
      input.charsWhile(isWhitespace);
    } while (consumeArgumentSeperator(input));

    input.read(')');
    input.charsWhile(isWhitespace);
    input.read('{');

    const children = [];

    while (input.peek() !== '}') {
      const block = parseBlock(input);

      if (block) {
        children.push(block);
      }
    }
    input.read('}');

    return {
      type: 'block',
      scopes: [
        {
          type: 'mixin',
          name,
          args,
        } as MixinStyleScope,
      ],
      children,
    } as BlockNode;
  },
};

export default directive;
