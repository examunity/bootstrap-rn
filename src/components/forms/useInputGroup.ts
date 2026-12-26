import { useContext } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import ListContext from '../helpers/ListContext';
import FloatingLabelContext from './FloatingLabelContext';
import InputGroupContext from './InputGroupContext';

type ElementType = 'input' | 'floating' | 'text' | 'btn';

const styles = StyleSheet.create({
  '.input-group > .form-control': css`
    position: relative; // For focus state's z-index
    flex: 1 1 auto;
    width: 1%;
    min-width: 0; // https://stackoverflow.com/questions/36247140/why-dont-flex-items-shrink-past-content-size

    // Bring the "active" form control to the top of surrounding elements
    &:focus {
      z-index: 5;
    }
  `,
  '.input-group .btn': css`
    position: relative;
    z-index: 2;

    &:focus {
      z-index: 5;
    }
  `,
  '.input-group > :not(:first-child)': css`
    margin-left: -$input-border-width;
  `,
  '.input-group > :not(:first-child) (border-radius)': css`
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  `,
  '.input-group > :not(:last-child) (border-radius)': css`
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  `,
});

// Returns the size of the group and the styles for an element inside of it. An
// input with a floating label has only the border radius of the group, all other
// styles belong to the element around it.
export default function useInputGroup(type: ElementType) {
  const group = useContext(InputGroupContext);
  const floatingLabel = useContext(FloatingLabelContext);
  const listItem = useContext(ListContext);

  if (!group) {
    return { size: undefined, classes: [] };
  }

  const isNested = type === 'input' && !!floatingLabel;
  const first = !!listItem?.first;
  const last = !!listItem?.last;

  return {
    size: group.size,
    classes: getStyles(styles, [
      (type === 'input' || type === 'floating') &&
        !isNested &&
        '.input-group > .form-control',
      type === 'btn' && '.input-group .btn',
      !first && !isNested && '.input-group > :not(:first-child)',
      !first &&
        type !== 'floating' &&
        '.input-group > :not(:first-child) (border-radius)',
      !last &&
        type !== 'floating' &&
        '.input-group > :not(:last-child) (border-radius)',
    ]),
  };
}
