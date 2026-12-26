import React from 'react';
import { View as BaseView } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import { escapeSvg } from '../../theme/functions';
import useBackground from '../../hooks/useBackground';
import useMedia from '../../hooks/useMedia';
import useStyle from '../../hooks/useStyle';
import type { ThemeVariables } from '../../types';

type AccordionIconProps = {
  expanded: boolean;
};

const styles = StyleSheet.create({
  '.accordion-button::after': css`
    flex-shrink: 0;
    width: $accordion-icon-width;
    height: $accordion-icon-width;
    margin-left: auto;
    background-image: ${(t: ThemeVariables) =>
      escapeSvg(t['accordion-button-icon'])};
    background-repeat: no-repeat;
    background-size: $accordion-icon-width;
    // @include transition($accordion-icon-transition);
  `,
  '.accordion-button:not(.collapsed)::after': css`
    background-image: ${(t: ThemeVariables) =>
      escapeSvg(t['accordion-button-active-icon'])};
    transform: $accordion-icon-transform;
  `,
});

function AccordionIcon({ expanded }: AccordionIconProps) {
  const media = useMedia();

  const classes = getStyles(styles, [
    '.accordion-button::after',
    expanded && '.accordion-button:not(.collapsed)::after',
  ]);

  const resolveStyle = useStyle(classes);
  const background = useBackground(resolveStyle({ media }));

  return <BaseView style={background.style}>{background.element}</BaseView>;
}

export default AccordionIcon;
