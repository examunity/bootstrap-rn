import React, { useEffect, useRef } from 'react';
import { BackHandler } from 'react-native';
import { Portal } from '@rn-primitives/portal';
import type { ViewRef } from '../View';

type DialogProps = {
  children: React.ReactNode;
  id: string;
  // eslint-disable-next-line react/no-unused-prop-types
  dialogRef: React.RefObject<ViewRef | null>;
  // eslint-disable-next-line react/no-unused-prop-types
  backgroundRef: React.RefObject<ViewRef | null>;
  onClose?: () => void;
  backdrop: boolean | 'static';
  backdropElement: React.ReactNode;
  // eslint-disable-next-line react/no-unused-prop-types
  scroll?: boolean;
};

function Dialog({
  children,
  id,
  backdrop,
  backdropElement,
  onClose: handleClose,
}: DialogProps) {
  // The handler changes while the dialog closes, but the order of the listeners
  // should be kept.
  const handleCloseRef = useRef(handleClose);
  handleCloseRef.current = handleClose;

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        handleCloseRef.current?.();
        return true;
      },
    );

    return () => {
      backHandler.remove();
    };
  }, []);

  return (
    <Portal name={id}>
      {backdrop && backdropElement}
      {children}
    </Portal>
  );
}

export default Dialog;
