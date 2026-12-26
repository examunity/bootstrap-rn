import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import { getStyles } from '../../utils';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import Heading from '../Heading';

export interface DropdownHeaderProps extends ViewProps {}

const styles = StyleSheet.create({
  '.dropdown-header': css`
    // display: block;
    padding: $dropdown-header-padding;
  `,
  '.dropdown-header --text': css`
    margin-bottom: 0; // for use with heading elements
    font-size: $font-size-sm;
    line-height: $font-size-sm * $headings-line-height; // added for bootstrap-rn
    color: $dropdown-header-color;
    // white-space: nowrap; // as with > li > a
  `,
});

function DropdownHeader(
  props: DropdownHeaderProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const classes = getStyles(styles, ['.dropdown-header']);
  const textClasses = getStyles(styles, ['.dropdown-header --text']);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <Heading size={6} style={[textClasses, textStyle]}>
        {children}
      </Heading>
    </View>
  );
}

export default DropdownHeader;
