import React from 'react';
import { GestureResponderEvent, Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Pressable, { PressableProps, PressableRef } from '../Pressable';
import View from '../View';
import { getStyles } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import AccordionContext from './AccordionContext';
import AccordionItemContext from './AccordionItemContext';
import AccordionIcon from './AccordionIcon';

export interface AccordionHeaderProps extends PressableProps {
  // Level of the heading (web).
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

const styles = StyleSheet.create({
  '.accordion-button': css`
    position: relative;
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    align-items: center;
    width: 100%;
    padding: $accordion-button-padding-y $accordion-button-padding-x;
    background-color: $accordion-button-bg;
    border-width: 0;
    border-radius: 0;
    @include transition($accordion-transition);

    // Accordion icon
    &:hover {
      z-index: 2;
    }

    &:focus {
      z-index: 3;
      @include platform(web) {
        outline-style: none; // outline: 0;
        box-shadow: $accordion-button-focus-box-shadow;
      }
    }
  `,
  '.accordion-button --text': css`
    font-size: $font-size-base;
    line-height: $font-size-base * $headings-line-height; // added for bootstrap-rn
    color: $accordion-button-color;
    text-align: left; // Reset button style
    @include transition(
      $accordion-transition
    ); // added for bootstrap-rn, the text has its own color
  `,
  '.accordion-button:not(.collapsed)': css`
    background-color: $accordion-button-active-bg;
    @include platform(web) {
      box-shadow: inset 0 -$accordion-border-width 0 $accordion-border-color;
    }
    @include platform(native) {
      padding-bottom: $accordion-button-padding-y - $accordion-border-width;
      border-bottom-width: $accordion-border-width;
      border-style: solid;
      border-color: $accordion-border-color;
    }
  `,
  '.accordion-button:not(.collapsed) --text': css`
    color: $accordion-button-active-color;
  `,
  '.accordion-item:first-of-type .accordion-button': css`
    border-top-left-radius: $accordion-inner-border-radius;
    border-top-right-radius: $accordion-inner-border-radius;
  `,
  '.accordion-item:last-of-type .accordion-button.collapsed': css`
    border-bottom-left-radius: $accordion-inner-border-radius;
    border-bottom-right-radius: $accordion-inner-border-radius;
  `,
});

const contentStyle = { flexGrow: 1, flexShrink: 1 };

function AccordionHeader(
  props: AccordionHeaderProps & React.RefAttributes<PressableRef>,
) {
  const {
    ref,
    children,
    level = 2,
    onPress: handlePress,
    style,
    textStyle,
    ...elementProps
  } = props;

  const { toggle, flush } = useForcedContext(AccordionContext);
  const { identifier, target, expanded, first, last } =
    useForcedContext(AccordionItemContext);

  const classes = getStyles(styles, [
    '.accordion-button',
    expanded && '.accordion-button:not(.collapsed)',
    first && !flush && '.accordion-item:first-of-type .accordion-button',
    last &&
      !flush &&
      !expanded &&
      '.accordion-item:last-of-type .accordion-button.collapsed',
  ]);
  const textClasses = getStyles(styles, [
    '.accordion-button --text',
    expanded && '.accordion-button:not(.collapsed) --text',
  ]);

  const button = (
    <Pressable
      {...elementProps}
      ref={ref}
      id={`${identifier}-header`}
      aria-expanded={expanded}
      aria-controls={identifier}
      onPress={(event: GestureResponderEvent) => {
        handlePress?.(event);
        toggle(target);
      }}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <View style={contentStyle}>{children}</View>
      <AccordionIcon expanded={expanded} />
    </Pressable>
  );

  if (Platform.OS !== 'web') {
    return button;
  }

  return (
    <View role="heading" aria-level={level}>
      {button}
    </View>
  );
}

export default AccordionHeader;
