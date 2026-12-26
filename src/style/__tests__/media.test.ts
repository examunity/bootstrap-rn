import StyleSheet from '../StyleSheet';
import { createMediaHandler, getUncheckedMedia } from '../media';

beforeAll(() => {
  StyleSheet.build({
    'grid-breakpoints': {
      xs: 0,
      sm: 576,
      md: 768,
      lg: 992,
      xl: 1200,
      xxl: 1400,
    },
  });
});

describe('createMediaHandler', () => {
  it('compares the viewport with breakpoints', () => {
    const media = createMediaHandler('md', true);

    expect([media.up('sm'), media.up('md'), media.up('lg')]).toEqual([
      true,
      true,
      false,
    ]);
    expect([media.down('sm'), media.down('md'), media.down('lg')]).toEqual([
      false,
      false,
      true,
    ]);
    expect([media.only('sm'), media.only('md')]).toEqual([false, true]);
    expect([
      media.between('sm', 'md'),
      media.between('md', 'lg'),
      media.between('lg', 'xl'),
    ]).toEqual([false, true, false]);
  });

  it('has no upper limit for xs', () => {
    const media = createMediaHandler('xxl', true);

    expect(media.down('xs')).toBe(true);
    expect(media.between('sm', 'xs')).toBe(true);
  });

  it('throws before mounting, except for the unchecked handler', () => {
    const media = createMediaHandler('md', false);

    expect(() => media.up('md')).toThrow('before mounting');
    expect(() => media.down('md')).toThrow('before mounting');
    expect(() => media.only('md')).toThrow('before mounting');
    expect(() => media.between('md', 'lg')).toThrow('before mounting');
    expect(getUncheckedMedia(media).up('md')).toBe(true);
  });

  it('throws if the viewport is unknown', () => {
    const media = createMediaHandler(null, false);

    expect(() => getUncheckedMedia(media).up('md')).toThrow('before mounting');
  });

  it('returns custom media handlers as they are', () => {
    const { up, down, only, between } = createMediaHandler('md', true);
    const media = { up, down, only, between };

    expect(getUncheckedMedia(media)).toBe(media);
  });
});
