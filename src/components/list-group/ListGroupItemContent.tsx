import React from 'react';
import Text from '../Text';
import View from '../View';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';
import ListGroupContext from './ListGroupContext';

type ListGroupItemContentProps = {
  children?: React.ReactNode;
};

const contentStyle = { flexGrow: 1, flexShrink: 1 };

// Adds the number of the item in a numbered list group.
function ListGroupItemContent({ children }: ListGroupItemContentProps) {
  const { position } = useForcedContext(ListContext);
  const { numbered } = useForcedContext(ListGroupContext);

  if (!numbered) {
    return children;
  }

  return (
    <>
      <Text>{`${position}. `}</Text>
      <View style={contentStyle}>{children}</View>
    </>
  );
}

export default ListGroupItemContent;
