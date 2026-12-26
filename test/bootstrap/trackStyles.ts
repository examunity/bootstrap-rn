// Records which styles are used, so that styles without a case are found. Has
// to be imported before any component.
import StyleSheet from '../../src/style/StyleSheet';

export const definedStyles = new Set<string>();
export const usedStyles = new Set<string>();

const { create } = StyleSheet;

// @ts-expect-error The types of the keys are not relevant here.
StyleSheet.create = (source: Record<string, object>) => {
  Object.keys(source).forEach((key) => definedStyles.add(key));

  return new Proxy(create(source), {
    get(target, key: string) {
      usedStyles.add(key);
      return target[key];
    },
  });
};
