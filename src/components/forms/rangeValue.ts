export type RangeLimits = { min: number; max: number; step: number };

// Returns the nearest allowed value.
export const normalizeRangeValue = (
  value: number,
  { min, max, step }: RangeLimits,
) => {
  const steps = Math.round((value - min) / step);
  // The last step can be smaller than the maximum.
  const maxSteps = Math.floor((max - min) / step + 1e-9);
  const result = min + Math.min(Math.max(steps, 0), maxSteps) * step;

  // Remove floating point errors, e.g. 0.1 * 3.
  return Number(result.toFixed(10));
};

// Returns the position between 0 and 1.
export const getRangePosition = (
  value: number,
  { min, max }: Pick<RangeLimits, 'min' | 'max'>,
) => (max > min ? Math.min(Math.max((value - min) / (max - min), 0), 1) : 0);
