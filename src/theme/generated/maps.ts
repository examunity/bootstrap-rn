// Generated from Bootstrap v5.3.9 by "npm run generate-theme". Do not edit.
//
// Bootstrap is released under the MIT license.
// Copyright (c) 2011-2025 The Bootstrap Authors

import { THEME_COLORS, SPACERS } from './proxies';
import negativify from '../negativify';
import type { ThemeVariables } from '../../types';

export const UTILITIES_COLORS = THEME_COLORS;

export const UTILITIES_TEXT = {
  ...UTILITIES_COLORS,
  black: (t: ThemeVariables) => t.black,
  white: (t: ThemeVariables) => t.white,
  body: (t: ThemeVariables) => t['body-color'],
};

export const UTILITIES_TEXT_COLORS = UTILITIES_TEXT;

export const UTILITIES_BG = {
  ...UTILITIES_COLORS,
  black: (t: ThemeVariables) => t.black,
  white: (t: ThemeVariables) => t.white,
  body: (t: ThemeVariables) => t['body-bg'],
};

export const UTILITIES_BG_COLORS = UTILITIES_BG;

export const UTILITIES_BORDER = {
  ...UTILITIES_COLORS,
  black: (t: ThemeVariables) => t.black,
  white: (t: ThemeVariables) => t.white,
};

export const UTILITIES_BORDER_COLORS = UTILITIES_BORDER;

export const UTILITIES_LINKS_UNDERLINE = UTILITIES_COLORS;

export const NEGATIVE_SPACERS = negativify(SPACERS);

export const GUTTERS = SPACERS;
