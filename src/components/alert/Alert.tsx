import React, { useMemo } from 'react';
import View, { ViewProps, ViewRef } from '../View';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles, each } from '../../utils';
import {
  THEME_COLORS,
  THEME_COLORS_BG_SUBTLE,
  THEME_COLORS_BORDER_SUBTLE,
  THEME_COLORS_TEXT,
} from '../../theme/proxies';
import AlertContext from './AlertContext';
import AlertHeading from './AlertHeading';
import AlertLink from './AlertLink';

export interface AlertProps extends ViewProps {
  color?: keyof typeof THEME_COLORS;
  dismissible?: boolean;
}

const styles = StyleSheet.create({
  '.alert': css`
    position: relative;
    padding: $alert-padding-y $alert-padding-x;
    margin-bottom: $alert-margin-bottom;
    background-color: transparent;
    border: $alert-border-width solid transparent;
    border-radius: $alert-border-radius;
  `,
  ...each(THEME_COLORS, (state) => ({
    [`.alert-${state}`]: css`
      background-color: ${THEME_COLORS_BG_SUBTLE[state]};
      border-color: ${THEME_COLORS_BORDER_SUBTLE[state]};
    `,
    [`.alert-${state} --text`]: css`
      color: ${THEME_COLORS_TEXT[state]};
    `,
  })),
  '.alert-dismissible': css`
    padding-right: $alert-dismissible-padding-r;
  `,
});

function Alert(props: AlertProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    color = 'primary',
    dismissible = false,
    style,
    textStyle,
    ...elementProps
  } = props;

  const classes = getStyles(styles, [
    '.alert',
    `.alert-${color}`,
    dismissible && '.alert-dismissible',
  ]);

  const textClasses = getStyles(styles, [`.alert-${color} --text`]);

  const contextValue = useMemo(
    () => ({ color, dismissible }),
    [color, dismissible],
  );

  return (
    <View
      {...elementProps}
      ref={ref}
      role="alert"
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <AlertContext.Provider value={contextValue}>
        {children}
      </AlertContext.Provider>
    </View>
  );
}

export default Object.assign(Alert, {
  Context: AlertContext,
  Heading: AlertHeading,
  Link: AlertLink,
});
