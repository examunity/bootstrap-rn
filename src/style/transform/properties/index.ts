import { Platform } from 'react-native';
import { getStylesForProperty } from 'css-to-react-native';
import borderSide from './borderSide';
import transform from './transform';
import backgroundSize from './backgroundSize';
import backgroundPosition from './backgroundPosition';
import backgroundPositionX from './backgroundPositionX';
import backgroundPositionY from './backgroundPositionY';

type PropertyTransform = (value: string) => object | null;

// Applies the value to several longhand properties.
const longhands =
  (...propNames: string[]): PropertyTransform =>
  (value) =>
    Object.assign(
      {},
      ...propNames.map((propName) => getStylesForProperty(propName, value)),
    );

// Properties that are not (correctly) handled by css-to-react-native. All
// other properties fall back to css-to-react-native.
const properties: Record<string, PropertyTransform> = {
  'box-shadow': (value) => (Platform.OS === 'web' ? { boxShadow: value } : {}),
  'margin-vertical': longhands('marginTop', 'marginBottom'),
  // Among other things workaround for react-native issue #350
  // https://github.com/facebook/react-native/issues/350#issuecomment-375238958
  'margin-horizontal': longhands('marginLeft', 'marginRight'),
  'padding-vertical': longhands('paddingTop', 'paddingBottom'),
  'padding-horizontal': longhands('paddingLeft', 'paddingRight'),
  'border-top': borderSide('Top'),
  'border-right': borderSide('Right'),
  'border-bottom': borderSide('Bottom'),
  'border-left': borderSide('Left'),
  transform,
  // On native, components animate with useTransition instead.
  transition: (value) =>
    Platform.OS === 'web' ? { transition: value.replace(/\s+/g, ' ') } : {},
  'background-size': backgroundSize,
  'background-position': backgroundPosition,
  'background-position-x': backgroundPositionX,
  'background-position-y': backgroundPositionY,
  // Workaround for react-native issue #19981
  // https://github.com/facebook/react-native/issues/19981
  'border-color': (value) =>
    value.split(' ').length === 1
      ? { borderColor: value }
      : getStylesForProperty('borderColor', value),
};

export default properties;
