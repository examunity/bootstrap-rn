import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import CollapseView from '../helpers/CollapseView';
import { getStyles } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import AccordionItemContext from './AccordionItemContext';

export interface AccordionBodyProps extends ViewProps {}

const styles = StyleSheet.create({
  '.accordion-body': css`
    padding: $accordion-body-padding-y $accordion-body-padding-x;
  `,
});

function AccordionBody(
  props: AccordionBodyProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const { identifier, expanded } = useForcedContext(AccordionItemContext);

  const classes = getStyles(styles, ['.accordion-body']);

  // Accessiblity role region is only supported on web.
  const role = Platform.OS === 'web' ? 'region' : undefined;

  return (
    <CollapseView visible={expanded}>
      <View
        {...elementProps}
        ref={ref}
        id={identifier}
        role={role}
        aria-labelledby={`${identifier}-header`}
        style={[classes, style]}
      >
        {children}
      </View>
    </CollapseView>
  );
}

export default AccordionBody;
