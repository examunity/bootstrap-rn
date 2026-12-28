import React, { useState, useMemo } from 'react';
import {
  TextStyle,
  FocusEvent,
  BlurEvent,
  StyleSheet as StyleUtils,
} from 'react-native';
import StyleSheet from '../../../style/StyleSheet';
import css from '../../../style/css';
import Pressable, { PressableRef } from '../../Pressable';
import Text from '../../Text';
import ListGroup from '../../list-group/ListGroup';
import Offcanvas from '../../offcanvas/Offcanvas';
import useBackground from '../../../hooks/useBackground';
import NavbarContext from '../../navbar/NavbarContext';
import PickerNativeContext from './PickerNativeContext';
import type { PickerProps, MenuComponentProps } from '../Picker';
import type { PickerItemProps } from '../PickerItem';

export interface BasePickerProps extends PickerProps {
  style: TextStyle[];
}

const styles = StyleSheet.create({
  menu: css`
    padding: 0;
  `,
});

// Ref: https://reactnative.dev/docs/text-style-props
const textStyleKeys = [
  'color',
  'fontFamily',
  'fontSize',
  'fontStyle',
  'fontWeight',
  'includeFontPadding',
  'fontVariant',
  'letterSpacing',
  'lineHeight',
  'textAlign',
  'textAlignVertical',
  'textDecorationColor',
  'textDecorationLine',
  'textDecorationStyle',
  'textShadowColor',
  'textShadowOffset',
  'textShadowRadius',
  'textTransform',
  'writingDirection',
];

const extractTextStyles = (
  style: ReturnType<typeof useBackground>['style'],
) => {
  const flattenedStyle = StyleUtils.flatten(style);
  const textStyles: { [key: string]: string } = {};

  Object.entries(flattenedStyle).forEach(([key, value]) => {
    if (textStyleKeys.includes(key)) {
      textStyles[key] = value;
    }
  });

  return textStyles;
};

type GetTextProps = {
  children: React.ReactNode;
  selectedValue?: string | null | undefined;
};

const getText = ({ children, selectedValue }: GetTextProps) => {
  // Conditional items might be empty.
  const selectedItem = React.Children.toArray(children).find(
    (child): child is React.ReactElement<PickerItemProps> =>
      React.isValidElement<PickerItemProps>(child) &&
      child.props.value === selectedValue,
  );

  return selectedItem?.props.label;
};

interface DefaultMenuProps extends MenuComponentProps {
  visible: boolean;
}

function DefaultMenu({
  children,
  visible,
  selectedValue,
  onValueChange: handleValueChange,
  onClose: handleClose,
}: DefaultMenuProps) {
  const contextValue = useMemo(
    () => ({
      selectedValue,
      handleValueChange,
    }),
    [selectedValue, handleValueChange],
  );

  return (
    // An offcanvas of an expanded navbar is always shown, but not the menu.
    <NavbarContext.Provider value={null}>
      <Offcanvas placement="bottom" visible={visible} onClose={handleClose}>
        <Offcanvas.Body contentContainerStyle={styles.menu}>
          <PickerNativeContext.Provider value={contextValue}>
            <ListGroup flush>{children}</ListGroup>
          </PickerNativeContext.Provider>
        </Offcanvas.Body>
      </Offcanvas>
    </NavbarContext.Provider>
  );
}
/* eslint-enable */

function Picker(props: BasePickerProps & React.RefAttributes<PressableRef>) {
  const {
    ref,
    children,
    selectedValue,
    onValueChange = () => {},
    onFocus = () => {},
    onBlur = () => {},
    placeholder,
    placeholderTextColor,
    disabled = false,
    MenuComponent,
    style,
    ...elementProps
  } = props;

  const background = useBackground(style);

  const [visible, setVisible] = useState(false);

  const textStyle = extractTextStyles(background.style);

  const showPlaceholder = selectedValue === undefined || selectedValue === null;

  const text = showPlaceholder
    ? placeholder
    : getText({ children, selectedValue });

  const handleValueChange = (nextValue: string) => {
    onValueChange(nextValue);
    setVisible(false);
  };
  const handleClose = () => {
    setVisible(false);
  };

  const handleFocus = (event: FocusEvent) => {
    onFocus(event);
  };

  const handleBlur = (event: BlurEvent) => {
    onBlur(event);
  };

  const menuProps = {
    selectedValue,
    onValueChange: handleValueChange,
    onClose: handleClose,
  };

  return (
    <>
      <Pressable
        // A label replaces the text of the picker for screen readers.
        accessibilityValue={elementProps['aria-label'] ? { text } : undefined}
        {...elementProps}
        ref={ref}
        role="combobox"
        onPress={() => {
          setVisible(true);
        }}
        onFocus={(event: FocusEvent) => {
          handleFocus(event);
        }}
        onBlur={(event: BlurEvent) => {
          handleBlur(event);
        }}
        disabled={disabled}
        style={background.style}
      >
        {background.element}
        <Text
          numberOfLines={1}
          style={[
            textStyle,
            showPlaceholder && { color: placeholderTextColor },
          ]}
        >
          {showPlaceholder ? text || <Text>&nbsp;</Text> : text}
        </Text>
      </Pressable>
      {MenuComponent ? (
        visible && <MenuComponent {...menuProps}>{children}</MenuComponent>
      ) : (
        // Always mounted, so that the offcanvas can open and close with a
        // transition.
        <DefaultMenu {...menuProps} visible={visible}>
          {children}
        </DefaultMenu>
      )}
    </>
  );
}

export default Picker;
