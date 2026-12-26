import React from 'react';
import View, { ViewProps, ViewRef } from '../View';
import Heading from '../Heading';
import StyleSheet from '../../style/StyleSheet';
import { getStyles } from '../../utils';
import css from '../../style/css';

export interface PopoverHeaderProps extends ViewProps {}

const styles = StyleSheet.create({
  '.popover-header': css`
    padding: $popover-header-padding-y $popover-header-padding-x;
    background-color: $popover-header-bg;
    border-bottom-width: $popover-border-width;
    border-style: solid;
    border-color: $popover-border-color;
    border-top-left-radius: $popover-inner-border-radius;
    border-top-right-radius: $popover-inner-border-radius;
  `,
  '.popover-header --text': css`
    margin-bottom: 0; // Reset the default from Reboot
    font-size: $popover-header-font-size;
    line-height: $popover-header-font-size * $headings-line-height; // added for bootstrap-rn
    color: $popover-header-color;
  `,
});

function PopoverHeader(
  props: PopoverHeaderProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const classes = getStyles(styles, ['.popover-header']);
  const textClasses = getStyles(styles, ['.popover-header --text']);

  // composite component
  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <Heading size={3} style={[textClasses, textStyle]}>
        {children}
      </Heading>
    </View>
  );
}

export default PopoverHeader;
