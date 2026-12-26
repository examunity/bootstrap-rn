import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Link, { LinkProps } from '../Link';
import { getStyles, each } from '../../utils';
import { THEME_COLORS, THEME_COLORS_TEXT } from '../../theme/proxies';
import useForcedContext from '../../hooks/useForcedContext';
import AlertContext from './AlertContext';
import type { TextRef } from '../Text';

export interface AlertLinkProps extends LinkProps {}

const styles = StyleSheet.create({
  '.alert-link': css`
    font-weight: $alert-link-font-weight;
  `,
  ...each(THEME_COLORS, (state) => ({
    [`.alert-${state} .alert-link`]: css`
      color: ${THEME_COLORS_TEXT[state]};
      text-decoration-color: ${THEME_COLORS_TEXT[state]}; // added for bootstrap-rn

      &:hover {
        color: ${THEME_COLORS_TEXT[state]}; // added for bootstrap-rn
        text-decoration-color: ${THEME_COLORS_TEXT[state]}; // added for bootstrap-rn
      }
    `,
  })),
});

function AlertLink(props: AlertLinkProps & React.RefAttributes<TextRef>) {
  const { ref, style, ...elementProps } = props;

  const { color } = useForcedContext(AlertContext);

  const classes = getStyles(styles, [
    '.alert-link',
    `.alert-${color} .alert-link`,
  ]);

  return <Link {...elementProps} ref={ref} style={[classes, style]} />;
}

export default AlertLink;
