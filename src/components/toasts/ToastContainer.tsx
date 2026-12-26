import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import ToastContainerContext from './ToastContainerContext';
import useList from '../../hooks/useList';

export interface ToastContainerProps extends ViewProps {}

const styles = StyleSheet.create({
  '.toast-container': css`
    position: absolute;
    // width: max-content;
    max-width: 100%;
    pointer-events: none;
  `,
});

function ToastContainer(
  props: ToastContainerProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const list = useList(children);

  const classes = getStyles(styles, ['.toast-container']);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <ToastContainerContext.Provider value>
        {list}
      </ToastContainerContext.Provider>
    </View>
  );
}

export default Object.assign(ToastContainer, {
  Context: ToastContainerContext,
});
