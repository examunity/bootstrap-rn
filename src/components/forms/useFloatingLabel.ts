import { useContext, useLayoutEffect } from 'react';
import FloatingLabelContext, {
  FloatingLabelState,
} from './FloatingLabelContext';

// Tells the floating label about the state of the input.
export default function useFloatingLabel({
  floating,
  multiline,
  disabled,
  plaintext,
}: FloatingLabelState) {
  const context = useContext(FloatingLabelContext);

  const setState = context?.setState;

  useLayoutEffect(() => {
    setState?.({ floating, multiline, disabled, plaintext });
  }, [setState, floating, multiline, disabled, plaintext]);

  return context;
}
