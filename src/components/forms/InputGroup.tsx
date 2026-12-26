import React, { useMemo } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useList from '../../hooks/useList';
import Feedback from './Feedback';
import InputGroupContext from './InputGroupContext';
import InputGroupText from './InputGroupText';

export interface InputGroupProps extends ViewProps {
  size?: 'sm' | 'lg';
}

const styles = StyleSheet.create({
  '.input-group': css`
    position: relative;
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    flex-wrap: wrap; // For form validation feedback
    align-items: stretch;
    width: 100%;
  `,
});

// The feedback is not part of the group, so the element before it keeps its
// rounded corners.
const isItem = (child: React.ReactElement) => child.type !== Feedback;

function InputGroup(props: InputGroupProps & React.RefAttributes<ViewRef>) {
  const { ref, children, size, style, ...elementProps } = props;

  const list = useList(children, isItem);

  const classes = getStyles(styles, ['.input-group']);

  const contextValue = useMemo(() => ({ size }), [size]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <InputGroupContext.Provider value={contextValue}>
        {list}
      </InputGroupContext.Provider>
    </View>
  );
}

export default Object.assign(InputGroup, {
  Context: InputGroupContext,
  Text: InputGroupText,
});
