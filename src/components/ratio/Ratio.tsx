import React from 'react';
import { StyleSheet as BaseStyleSheet } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import { ASPECT_RATIOS } from '../../theme/proxies';

export interface RatioProps extends ViewProps {
  // Name of a ratio in the theme or the width divided by the height.
  ratio?: keyof typeof ASPECT_RATIOS | number;
}

const styles = StyleSheet.create({
  '.ratio': css`
    position: relative;
    width: 100%;
  `,
});

// Bootstrap defines the height in percent of the width.
const getAspectRatio = (ratio: keyof typeof ASPECT_RATIOS | number) => {
  if (typeof ratio === 'number') {
    return ratio;
  }

  const ratios = StyleSheet.value('aspect-ratios') as Record<string, string>;

  return 100 / parseFloat(ratios[ratio]);
};

function Ratio(props: RatioProps & React.RefAttributes<ViewRef>) {
  const { ref, children, ratio = '1x1', style, ...elementProps } = props;

  const classes = getStyles(styles, ['.ratio']);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, { aspectRatio: getAspectRatio(ratio) }, style]}
    >
      <View style={BaseStyleSheet.absoluteFill}>{children}</View>
    </View>
  );
}

export default Ratio;
