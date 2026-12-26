import React, { useContext, useMemo } from 'react';
import {
  I18nManager,
  Pressable as BasePressable,
  PressableProps as BasePressableProps,
  View as BaseView,
} from 'react-native';
import TextStyleContext from '../style/TextStyleContext';
import getViewTextContext from '../style/getViewTextContext';
import cascadeStyle from '../style/cascadeStyle';
import { getGroupStyles } from '../style/groupStyle';
import useModifier from '../hooks/useModifier';
import useAction, { UseActionProps } from '../hooks/useAction';
import useMedia from '../hooks/useMedia';
import useStyle from '../hooks/useStyle';
import useInteractionState from '../hooks/useInteractionState';
import Caret, { CaretProps } from './Caret';
import Text from './Text';
import type {
  ExtendedViewStyle,
  ExtendedTextStyle,
  StyleProp,
  StyleName,
  UseActionableProps,
} from '../types';

export type PressableRef = BaseView;

type CaretTypes = boolean | CaretProps;

export interface PressableProps
  extends
    UseActionProps,
    UseActionableProps,
    Omit<BasePressableProps, 'children' | 'style'> {
  children?: React.ReactNode;
  caret?: CaretTypes;
  active?: boolean;
  style?: StyleProp<ExtendedViewStyle>;
  activeStyle?: StyleProp<ExtendedViewStyle>;
  textStyle?: StyleProp<ExtendedTextStyle>;
  activeTextStyle?: StyleProp<ExtendedTextStyle>;
  styleName?: StyleName;
}

// One of the following should be set for aria support:
// 1) role
// 2) aria-label + aria-hint
// 3) accessibilityActions + onAccessibilityAction
export const getRole = (
  props: Pick<PressableProps, 'role' | 'accessibilityActions' | 'aria-label'>,
) => {
  const { role, accessibilityActions } = props;

  if (role) {
    return role;
  }

  if (props['aria-label'] || accessibilityActions) {
    return undefined;
  }

  return 'button';
};

const applyCaret = (
  children: React.ReactNode,
  caret?: CaretTypes,
): React.ReactNode => {
  if (!caret) {
    return children;
  }

  const options = caret === true ? {} : caret;

  const element = <Caret color={options.color} direction={options.direction} />;
  const space = <Text> </Text>;

  const isLeftCaret =
    options.direction === (I18nManager.isRTL ? 'end' : 'start');

  if (isLeftCaret) {
    return (
      <>
        {element}
        {space}
        {children}
      </>
    );
  }

  return (
    <>
      {children}
      {space}
      {element}
    </>
  );
};

function Pressable(props: PressableProps & React.RefAttributes<PressableRef>) {
  const modifierProps = useModifier('useActionable', props);
  const actionProps = useAction(modifierProps);

  const {
    ref,
    children,
    caret = false,
    active = false,
    style,
    activeStyle,
    textStyle,
    activeTextStyle,
    styleName,
    ...elementProps
  } = actionProps;

  const media = useMedia();
  const context = useContext(TextStyleContext);
  const inherited = getViewTextContext(context);

  const resolveStyle = useStyle(style, styleName);
  const resolveActiveStyle = useStyle(active && activeStyle);
  const resolveTextStyle = useStyle([inherited.style, textStyle]);
  const resolveActiveTextStyle = useStyle(active && activeTextStyle);

  const { interaction, interactionProps } = useInteractionState(elementProps);

  const hasTextStyle = inherited.required || textStyle;
  const wrappedChildren = applyCaret(children, caret);

  // Active styles override the styles incl. their interaction states, so they
  // are resolved separately and merged afterwards. On web the pressable passes
  // the values of text styles with interaction states to its text by custom
  // properties (groupStyle).
  const [groupStyle, groupTextStyle] = useMemo(
    () =>
      getGroupStyles(
        cascadeStyle([
          resolveTextStyle({ media, interaction }),
          resolveActiveTextStyle({ media, interaction }),
        ]),
      ),
    [resolveTextStyle, resolveActiveTextStyle, media, interaction],
  );

  const contextValue = useMemo(
    () => ({
      style: groupTextStyle,
      hasTextAncestor: inherited.hasTextAncestor,
    }),
    [groupTextStyle, inherited.hasTextAncestor],
  );

  return (
    <BasePressable
      {...elementProps}
      {...interactionProps}
      ref={ref}
      role={getRole(actionProps)}
      style={cascadeStyle([
        groupStyle,
        resolveStyle({ media, interaction }),
        resolveActiveStyle({ media, interaction }),
      ])}
    >
      {hasTextStyle ? (
        <TextStyleContext.Provider value={contextValue}>
          {wrappedChildren}
        </TextStyleContext.Provider>
      ) : (
        wrappedChildren
      )}
    </BasePressable>
  );
}

export default Pressable;
