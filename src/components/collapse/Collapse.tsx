import React from 'react';
import type { ViewProps, ViewRef } from '../View';
import CollapseView from '../helpers/CollapseView';
import useForcedContext from '../../hooks/useForcedContext';
import CollapseContext from './CollapseContext';
import CollapseProvider from './CollapseProvider';
import useToggleCollapse from './useToggleCollapse';

export interface CollapseProps extends ViewProps {}

function Collapse(props: CollapseProps & React.RefAttributes<ViewRef>) {
  const { ref, children, ...elementProps } = props;

  const { identifier, visible } = useForcedContext(CollapseContext);

  return (
    <CollapseView
      {...elementProps}
      ref={ref}
      id={identifier}
      visible={!!visible}
    >
      {children}
    </CollapseView>
  );
}

export default Object.assign(Collapse, {
  Context: CollapseContext,
  Provider: CollapseProvider,
  useToggle: useToggleCollapse,
});
