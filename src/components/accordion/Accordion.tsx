import React from 'react';
import View, { ViewProps, ViewRef } from '../View';
import useList from '../../hooks/useList';
import AccordionBody from './AccordionBody';
import AccordionContext from './AccordionContext';
import AccordionHeader from './AccordionHeader';
import AccordionItem from './AccordionItem';
import useAccordion, { AccordionTarget } from './useAccordion';

export interface AccordionProps extends ViewProps {
  // Target of the open item, or a list if alwaysOpen is set.
  defaultActiveTarget?: AccordionTarget;
  activeTarget?: AccordionTarget;
  onChange?: (activeTargets: string[]) => void;
  // Keeps the other items open if an item is opened.
  alwaysOpen?: boolean;
  flush?: boolean;
}

function Accordion(props: AccordionProps & React.RefAttributes<ViewRef>) {
  const {
    children,
    defaultActiveTarget = null,
    activeTarget,
    onChange,
    alwaysOpen = false,
    flush = false,
    ...elementProps
  } = props;

  const list = useList(children);

  const accordion = useAccordion(
    defaultActiveTarget,
    activeTarget,
    onChange,
    alwaysOpen,
    flush,
  );

  return (
    <View {...elementProps}>
      <AccordionContext.Provider value={accordion}>
        {list}
      </AccordionContext.Provider>
    </View>
  );
}

export default Object.assign(Accordion, {
  Context: AccordionContext,
  Item: AccordionItem,
  Header: AccordionHeader,
  Body: AccordionBody,
});
