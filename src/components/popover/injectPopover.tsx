import React from 'react';
import useFade from '../../hooks/useFade';
import useLastVisible from '../../hooks/useLastVisible';
import useOverlay from '../../hooks/useOverlay';
import { normalizeNumber } from '../../style/math';
import StyleSheet from '../../style/StyleSheet';
import Portal from '../helpers/Portal';
import BackdropHandler from '../helpers/BackdropHandler';
import Popover from './Popover';
import type { ViewRef } from '../View';
import type {
  OverlayTrigger,
  OverlayPlacement,
  OverlayProps,
} from '../../types';
import { concatRefs, optional } from '../../utils';

export interface InjectPopoverProps extends OverlayProps {
  popover: {
    title?: React.ReactNode;
    content: React.ReactNode;
    trigger?: OverlayTrigger;
    placement?: OverlayPlacement;
  };
}

const closingStyle = { pointerEvents: 'none' } as const;

export default function injectPopover<Props>(
  Target: React.ComponentType<Props>,
) {
  function OverlayPopover(
    props: Props & InjectPopoverProps & React.RefAttributes<ViewRef>,
  ) {
    const {
      ref,
      popover: {
        title,
        content,
        trigger = 'press',
        placement = 'right',
        ...popoverProps
      },
      defaultVisible = false,
      visible: controlledVisible,
      onToggle = () => {},
      ...elementProps
    } = props;

    const offset = normalizeNumber(StyleSheet.value('popover-arrow-height'));

    const overlay = useOverlay({
      defaultVisible,
      controlledVisible,
      onToggle,
      offset,
      align: 'center',
      placement,
      trigger,
    });

    if ('maxWidth' in overlay.content.style) {
      // @ts-expect-error We remove maxWidth, because maxWidth is set as style on Popover component.
      delete overlay.content.style.maxWidth;
    }

    const fade = useFade(overlay.visible);
    const {
      content: overlayContent,
      arrow,
      placement: overlayPlacement,
    } = useLastVisible(overlay, overlay.visible);

    return (
      <>
        <Target
          {...(elementProps as Props)}
          {...overlay.trigger.getProps(elementProps)}
          ref={concatRefs(ref, overlay.trigger.ref)}
          {...optional(overlay.visible, {
            'aria-describedby': overlay.identifier,
          })}
        />
        {fade.mounted && (
          <Portal name={overlay.identifier}>
            {overlay.visible && (
              <BackdropHandler
                onClose={() => {
                  overlay.setVisible(false);
                }}
              />
            )}
            <Popover
              {...popoverProps}
              {...overlay.content.getProps(popoverProps)}
              ref={overlay.content.ref}
              id={overlay.identifier}
              placement={overlayPlacement}
              style={[
                overlayContent.style,
                fade.style,
                !overlay.visible && closingStyle,
              ]}
              floating
            >
              <Popover.Arrow
                {...overlay.arrow.getProps({})}
                ref={overlay.arrow.ref}
                style={arrow.style}
              />
              {title && <Popover.Header>{title}</Popover.Header>}
              <Popover.Body>{content}</Popover.Body>
            </Popover>
          </Portal>
        )}
      </>
    );
  }

  OverlayPopover.displayName = 'Overlay(Popover)';

  return OverlayPopover;
}
