import React from 'react';
import useFade from '../../hooks/useFade';
import useLastVisible from '../../hooks/useLastVisible';
import useOverlay from '../../hooks/useOverlay';
import { normalizeNumber } from '../../style/math';
import StyleSheet from '../../style/StyleSheet';
import Portal from '../helpers/Portal';
import BackdropHandler from '../helpers/BackdropHandler';
import Tooltip from './Tooltip';
import type { ViewRef } from '../View';
import type {
  OverlayTrigger,
  OverlayPlacement,
  OverlayProps,
} from '../../types';
import { concatRefs, optional } from '../../utils';

export interface InjectTooltipProps extends OverlayProps {
  tooltip: {
    title: React.ReactNode;
    trigger?: OverlayTrigger;
    placement?: OverlayPlacement;
  };
}

const closingStyle = { pointerEvents: 'none' } as const;

export default function injectTooltip<Props>(
  Target: React.ComponentType<Props>,
) {
  function OverlayTooltip(
    props: Props & InjectTooltipProps & React.RefAttributes<ViewRef>,
  ) {
    const {
      ref,
      tooltip: {
        title,
        trigger = 'hover focus',
        placement = 'top',
        ...tooltipProps
      },
      defaultVisible = false,
      visible: controlledVisible,
      onToggle = () => {},
      ...elementProps
    } = props;

    const offset = normalizeNumber(StyleSheet.value('tooltip-arrow-height'));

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
      // @ts-expect-error We remove maxWidth, because maxWidth is set as style on Tooltip component.
      delete overlay.content.style.maxWidth;
    }

    const fade = useFade(overlay.visible, StyleSheet.value('tooltip-opacity'));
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
            <Tooltip
              {...tooltipProps}
              {...overlay.content.getProps(tooltipProps)}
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
              <Tooltip.Arrow
                {...overlay.arrow.getProps({})}
                ref={overlay.arrow.ref}
                style={arrow.style}
              />
              <Tooltip.Inner>{title}</Tooltip.Inner>
            </Tooltip>
          </Portal>
        )}
      </>
    );
  }

  OverlayTooltip.displayName = 'Overlay(Tooltip)';

  return OverlayTooltip;
}
