import React, { useMemo } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import FormCheckContext from './FormCheckContext';
import FormCheckLabel from './FormCheckLabel';

export interface FormCheckProps extends ViewProps {
  reverse?: boolean;
  // Adds space for the next one in the same row.
  inline?: boolean;
  disabled?: boolean;
  valid?: boolean;
  invalid?: boolean;
}

const styles = StyleSheet.create({
  '.form-check': css`
    // display: block;
    flex-direction: row; // added for bootstrap-rn
    min-height: $form-check-min-height;
    // padding-left: $form-check-padding-start;
    margin-bottom: $form-check-margin-bottom;
  `,
  '.form-check-reverse': css`
    flex-direction: row-reverse; // added for bootstrap-rn
    // padding-right: $form-check-padding-start;
    // padding-left: 0;
  `,
  '.form-check-reverse --text': css`
    text-align: right;
  `,
  '.form-check-inline': css`
    // display: inline-block;
    margin-right: $form-check-inline-margin-end;
  `,
  '.form-switch.form-check': css`
    // padding-left: $form-switch-padding-start;
  `,
});

function FormCheck(props: FormCheckProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    reverse = false,
    inline = false,
    disabled = false,
    valid = false,
    invalid = false,
    style,
    textStyle,
    ...elementProps
  } = props;

  const classes = getStyles(styles, [
    '.form-check',
    reverse && '.form-check-reverse',
    inline && '.form-check-inline',
  ]);
  const textClasses = getStyles(styles, [
    reverse && '.form-check-reverse --text',
  ]);

  const contextValue = useMemo(
    () => ({ reverse, disabled, valid, invalid }),
    [reverse, disabled, valid, invalid],
  );

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <FormCheckContext.Provider value={contextValue}>
        {children}
      </FormCheckContext.Provider>
    </View>
  );
}

export default Object.assign(FormCheck, {
  Label: FormCheckLabel,
});
