import { useContext } from 'react';
import StyleSheet from '../style/StyleSheet';
import getColorStyle from '../style/getColorStyle';
import TextStyleContext from '../style/TextStyleContext';

type CurrentColor = { color: string; style?: object };

// Returns the text color of the parent, like currentcolor in css. On web the
// color might be a css class. In that case the class has to be applied with the
// style and the color is "currentcolor".
export default function useCurrentColor(): CurrentColor {
  const context = useContext(TextStyleContext);

  if (context && context.style) {
    const result = getColorStyle(context.style);

    if (result.color) {
      return result as CurrentColor;
    }
  }

  return { color: StyleSheet.value('body-color') as string };
}
