import StyleSheet from '../style/StyleSheet';
import css from '../style/css';
import { getStyles } from '../utils';
import useTransition from './useTransition';

const styles = StyleSheet.create({
  '.fade': css`
    @include transition($transition-fade);
  `,
});

// Fades an element in and out. The opacity is the one of the visible element.
export default function useFade(visible: boolean, opacity: unknown = 1) {
  const { mounted, getStyle } = useTransition(visible, {
    transition: StyleSheet.value('transition-fade'),
    property: 'opacity',
  });

  return {
    mounted,
    style: [
      getStyles(styles, ['.fade']),
      getStyle({ opacity: 0 }, Number(opacity)),
    ],
  };
}
