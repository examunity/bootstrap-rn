import type { GRID_BREAKPOINTS } from '../../theme/proxies';

// Suffix of the props for each breakpoint, e.g. sizeMd.
export const SUFFIXES = {
  xs: '',
  sm: 'Sm',
  md: 'Md',
  lg: 'Lg',
  xl: 'Xl',
  xxl: 'Xxl',
} as const satisfies Record<keyof typeof GRID_BREAKPOINTS, string>;

export type Breakpoint = keyof typeof SUFFIXES;

// Props for all breakpoints, e.g. offset, offsetSm, offsetMd, ...
export type BreakpointProps<Name extends string, Value> = {
  [K in `${Name}${(typeof SUFFIXES)[Breakpoint]}`]?: Value;
};

// Removes the props with the names from the other props and returns their values
// by name and breakpoint.
export const splitBreakpointProps = <Name extends string, Props extends object>(
  props: Props,
  names: readonly Name[],
) => {
  const rest = { ...props } as Record<string, unknown>;

  const values = names.map((name) => {
    const entries = Object.entries(SUFFIXES).map(([breakpoint, suffix]) => {
      const value = rest[`${name}${suffix}`];
      delete rest[`${name}${suffix}`];

      return [breakpoint, value];
    });

    return [name, Object.fromEntries(entries)];
  });

  return {
    rest: rest as Omit<Props, keyof BreakpointProps<Name, unknown>>,
    values: Object.fromEntries(values) as Record<
      Name,
      Record<Breakpoint, unknown>
    >,
  };
};
