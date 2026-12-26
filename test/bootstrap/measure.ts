import type { Measurement, Styles } from './types';

type Options = {
  parts?: Record<string, string>;
  properties?: Record<string, string[]>;
};

// Returns the computed styles and the size and position of all elements with a
// test id. This function runs in the browser, so it can't use anything outside
// of it.
export default function measure({
  parts = {},
  properties = {},
}: Options): Measurement {
  const SIDES = ['top', 'right', 'bottom', 'left'];
  const CORNERS = ['top-left', 'top-right', 'bottom-right', 'bottom-left'];

  const root = document.getElementById('root') as HTMLElement;
  const origin = root.getBoundingClientRect();

  const getTextElement = (element: Element): Element | null => {
    if (element.matches('[type="checkbox"], [type="radio"]')) {
      return null;
    }

    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName)) {
      return element;
    }

    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
      if (walker.currentNode.textContent?.trim()) {
        return walker.currentNode.parentElement;
      }
    }

    return null;
  };

  const getTextStyles = (style: CSSStyleDeclaration): Styles => ({
    color: style.color,
    'font-size': style.fontSize,
    'font-style': style.fontStyle,
    'font-weight': style.fontWeight,
    'line-height': style.lineHeight,
    'text-align': style.textAlign === 'start' ? 'left' : style.textAlign,
    'text-transform': style.textTransform,
  });

  // The decoration of an element applies to the text of all its descendants.
  const getDecoration = (element: Element, textElement: Element): Styles => {
    let current: Element | null = textElement;

    while (current) {
      const style = getComputedStyle(current);

      if (style.textDecorationLine !== 'none') {
        return {
          'text-decoration-line': style.textDecorationLine,
          'text-decoration-color': style.textDecorationColor,
        };
      }

      if (current === element) {
        break;
      }

      current = current.parentElement;
    }

    return { 'text-decoration-line': 'none' };
  };

  const getChannels = (color: string) => {
    const [r, g, b, a = 1] = (color.split(')')[0].match(/[\d.]+/g) ?? []).map(
      Number,
    );
    return { rgb: [r, g, b], a };
  };

  // Tables use an inset shadow to color their cells on top of the background.
  // Returns the visible color.
  const getBackground = (style: CSSStyleDeclaration): Styles => {
    const { backgroundColor, boxShadow } = style;

    if (!boxShadow.endsWith(' 0px 0px 0px 9999px inset')) {
      return { 'background-color': backgroundColor, 'box-shadow': boxShadow };
    }

    const background = getChannels(backgroundColor);
    const shadow = getChannels(boxShadow);
    const channels = background.rgb.map((channel, i) =>
      Math.round(channel * (1 - shadow.a) + shadow.rgb[i] * shadow.a),
    );

    return {
      'background-color': `rgb(${channels.join(', ')})`,
      'box-shadow': 'none',
    };
  };

  const getBoxStyles = (style: CSSStyleDeclaration): Styles => {
    const result: Styles = {
      ...getBackground(style),
      opacity: style.opacity,
    };

    if (style.backgroundImage.startsWith('url(')) {
      Object.assign(result, {
        'background-image': style.backgroundImage.replace(/, none$/, ''),
        'background-position': style.backgroundPosition,
        'background-repeat': style.backgroundRepeat,
        'background-size': style.backgroundSize,
      });
    }

    SIDES.forEach((side) => {
      const get = (name: string) => style.getPropertyValue(name);

      result[`margin-${side}`] = get(`margin-${side}`);
      result[`padding-${side}`] = get(`padding-${side}`);
      result[`border-${side}-width`] = get(`border-${side}-width`);

      if (parseFloat(get(`border-${side}-width`)) > 0) {
        result[`border-${side}-color`] = get(`border-${side}-color`);
        result[`border-${side}-style`] = get(`border-${side}-style`);
      }
    });

    CORNERS.forEach((corner) => {
      const name = `border-${corner}-radius`;
      result[name] = style.getPropertyValue(name);
    });

    return result;
  };

  // The outer size without transforms, independent of the box sizing.
  const getSize = (style: CSSStyleDeclaration, sides: [string, string]) => {
    const size = parseFloat(sides[0] === 'left' ? style.width : style.height);

    if (Number.isNaN(size)) {
      return null;
    }

    if (style.boxSizing === 'border-box') {
      return size;
    }

    return sides.reduce(
      (result, side) =>
        result +
        parseFloat(style.getPropertyValue(`padding-${side}`)) +
        parseFloat(style.getPropertyValue(`border-${side}-width`)),
      size,
    );
  };

  const getLayout = (
    style: CSSStyleDeclaration,
    element: Element | null,
  ): Styles => {
    const width = getSize(style, ['left', 'right']);
    const height = getSize(style, ['top', 'bottom']);
    const result: Styles = {};

    if (!element) {
      return { width: `${width}px`, height: `${height}px` };
    }

    const rect = element.getBoundingClientRect();

    result.width = `${width ?? rect.width}px`;
    result.height = `${height ?? rect.height}px`;

    if (style.transform === 'none') {
      result.x = `${rect.x - origin.x}px`;
      result.y = `${rect.y - origin.y}px`;
    }

    return result;
  };

  const measureElement = (element: Element, name: string): Styles => {
    const style = getComputedStyle(element);

    if (properties[name]) {
      return Object.fromEntries(
        properties[name].map((property) => [
          property,
          style.getPropertyValue(property),
        ]),
      );
    }

    if (style.display === 'none') {
      return { display: 'none' };
    }

    const textElement = getTextElement(element);

    return {
      ...getBoxStyles(style),
      ...getLayout(style, element),
      ...(textElement && {
        ...getTextStyles(getComputedStyle(textElement)),
        ...getDecoration(element, textElement),
      }),
    };
  };

  const measurePseudoElement = (element: Element, name: string): Styles => {
    const style = getComputedStyle(element, `::${name}`);

    return {
      ...getBoxStyles(style),
      ...getLayout(style, null),
      ...(/^"[^"]+"$/.test(style.content) && getTextStyles(style)),
    };
  };

  const result: Measurement = {};

  document.querySelectorAll('[data-testid]').forEach((element) => {
    const name = element.getAttribute('data-testid') as string;
    result[name] = measureElement(element, name);
  });

  ['before', 'after'].forEach((name) => {
    document.querySelectorAll(`[data-testid-${name}]`).forEach((element) => {
      result[element.getAttribute(`data-testid-${name}`) as string] =
        measurePseudoElement(element, name);
    });
  });

  Object.entries(parts).forEach(([name, path]) => {
    const [id, ...indexes] = path.split('/');
    const element = indexes.reduce<Element | null | undefined>(
      (current, index) =>
        index === '-1'
          ? current?.previousElementSibling
          : current?.children[Number(index)],
      document.querySelector(`[data-testid="${id}"]`),
    );

    if (element) {
      result[name] = measureElement(element, name);
    }
  });

  return result;
}
