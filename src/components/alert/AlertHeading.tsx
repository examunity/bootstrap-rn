import React from 'react';
import Heading, { HeadingProps } from '../Heading';
import type { TextRef } from '../Text';

export interface AlertHeadingProps extends Omit<HeadingProps, 'size'> {
  size?: HeadingProps['size'];
}

// The color is inherited from the alert.
function AlertHeading(props: AlertHeadingProps & React.RefAttributes<TextRef>) {
  const { ref, size = 4, ...elementProps } = props;

  return <Heading {...elementProps} ref={ref} size={size} />;
}

export default AlertHeading;
