// Types for the internal module of react-native-web used by createCssStyle.web.ts.
// It's not part of the public api, so check it on updates of react-native-web
// (the example app should still render correctly).
declare module 'react-native-web/dist/exports/StyleSheet/dom' {
  export function createSheet(): {
    id: string;
    getTextContent(): string;
    insert(cssText: string, group: number): void;
  };
}
