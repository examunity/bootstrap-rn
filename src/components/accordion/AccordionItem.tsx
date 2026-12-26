import React, { useId, useMemo } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getElementId, getStyles } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';
import AccordionContext from './AccordionContext';
import AccordionItemContext from './AccordionItemContext';

export interface AccordionItemProps extends ViewProps {
  target: string;
}

const styles = StyleSheet.create({
  '.accordion-item': css`
    background-color: $accordion-bg;
    border: $accordion-border-width solid $accordion-border-color;
  `,
  '.accordion-item --text': css`
    color: $accordion-color;
  `,
  '.accordion-item:first-of-type': css`
    border-top-left-radius: $accordion-border-radius;
    border-top-right-radius: $accordion-border-radius;
  `,
  '.accordion-item:not(:first-of-type)': css`
    border-top-width: 0;
  `,
  '.accordion-item:last-of-type': css`
    border-bottom-left-radius: $accordion-border-radius;
    border-bottom-right-radius: $accordion-border-radius;
  `,
  '.accordion-flush > .accordion-item': css`
    border-right-width: 0;
    border-left-width: 0;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  `,
  '.accordion-flush > .accordion-item:first-child': css`
    border-top-width: 0;
  `,
  '.accordion-flush > .accordion-item:last-child': css`
    border-bottom-width: 0;
  `,
});

function AccordionItem(
  props: AccordionItemProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, target, style, textStyle, ...elementProps } = props;

  const { activeTargets, flush } = useForcedContext(AccordionContext);
  const { first, last } = useForcedContext(ListContext);

  const identifier = getElementId(useId(), target);
  const expanded = activeTargets.includes(target);

  const classes = getStyles(styles, [
    '.accordion-item',
    first
      ? '.accordion-item:first-of-type'
      : '.accordion-item:not(:first-of-type)',
    last && '.accordion-item:last-of-type',
    flush && '.accordion-flush > .accordion-item',
    flush && first && '.accordion-flush > .accordion-item:first-child',
    flush && last && '.accordion-flush > .accordion-item:last-child',
  ]);
  const textClasses = getStyles(styles, ['.accordion-item --text']);

  const contextValue = useMemo(
    () => ({ identifier, target, expanded, first, last }),
    [identifier, target, expanded, first, last],
  );

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <AccordionItemContext.Provider value={contextValue}>
        {children}
      </AccordionItemContext.Provider>
    </View>
  );
}

export default AccordionItem;
