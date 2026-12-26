import { Platform } from 'react-native';
import getViewTextContext, {
  getInheritedTextStyle,
} from '../getViewTextContext';

describe('getInheritedTextStyle', () => {
  it('only returns inherited properties', () => {
    expect(
      getInheritedTextStyle([
        { color: 'red', padding: 1, backgroundColor: 'yellow' },
        { color: 'blue', fontSize: 12 },
      ]),
    ).toEqual({ color: 'blue', fontSize: 12 });
    expect(getInheritedTextStyle(undefined)).toEqual({});
  });
});

describe('getViewTextContext', () => {
  const style = { color: 'red' };
  const ancestorStyle = { fontSize: 12 };
  const context = { style, ancestorStyle, hasTextAncestor: true };

  it('is not required without context or style', () => {
    expect(getViewTextContext(null).required).toBe(false);
    expect(getViewTextContext({ style: undefined }).required).toBe(false);
  });

  it('passes on the style outside of texts', () => {
    expect(getViewTextContext({ style, hasTextAncestor: false })).toEqual({
      style,
      hasTextAncestor: false,
      required: true,
    });
  });

  it('resets the text ancestor inside of texts on native', () => {
    expect(getViewTextContext(context)).toEqual({
      style: [ancestorStyle, style],
      hasTextAncestor: false,
      required: true,
    });
  });

  it('keeps the text ancestor on web', () => {
    jest.replaceProperty(Platform, 'OS', 'web');

    expect(getViewTextContext(context)).toEqual({
      style,
      hasTextAncestor: true,
      required: true,
    });
  });
});
