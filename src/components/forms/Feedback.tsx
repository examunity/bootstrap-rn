import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Text, { TextProps, TextRef } from '../Text';
import { each, getStyles } from '../../utils';
import { FORM_VALIDATION_STATES } from '../../theme/proxies';
import type { FormValidationState, ThemeVariables } from '../../types';

export interface FeedbackProps extends TextProps {
  type?: keyof typeof FORM_VALIDATION_STATES;
  // Shows the feedback on top of the content below. The parent has to be
  // positioned relative.
  tooltip?: boolean;
}

const styles = StyleSheet.create({
  ...each(FORM_VALIDATION_STATES, (state, data: FormValidationState) => ({
    [`.${state}-feedback`]: css`
      // display: none;
      width: 100%;
      margin-top: $form-feedback-margin-top;
      font-size: $form-feedback-font-size;
      line-height: $form-feedback-font-size * $line-height-base; // added for bootstrap-rn
      font-style: $form-feedback-font-style;
      color: ${(t: ThemeVariables) => data(t).color};
    `,
    [`.${state}-tooltip`]: css`
      position: absolute;
      top: 100%;
      z-index: 5;
      // display: none;
      max-width: 100%; // Contain to parent when possible
      padding: $form-feedback-tooltip-padding-y $form-feedback-tooltip-padding-x;
      margin-top: 0.1rem;
      font-size: $form-feedback-tooltip-font-size;
      line-height: $form-feedback-tooltip-font-size * $line-height-base; // $form-feedback-tooltip-line-height
      color: ${(t: ThemeVariables) => data(t)['tooltip-color']};
      background-color: ${(t: ThemeVariables) => data(t)['tooltip-bg-color']};
      border-radius: $form-feedback-tooltip-border-radius;
    `,
  })),
});

function Feedback(props: FeedbackProps & React.RefAttributes<TextRef>) {
  const {
    ref,
    children,
    type,
    tooltip = false,
    style,
    ...elementProps
  } = props;

  const classes = getStyles(styles, [
    `.${type}-${tooltip ? 'tooltip' : 'feedback'}`,
  ]);

  return (
    <Text {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </Text>
  );
}

export default Feedback;
