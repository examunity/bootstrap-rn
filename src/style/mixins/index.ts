import mediaBreakpointBetween from './mediaBreakpointBetween';
import mediaBreakpointDown from './mediaBreakpointDown';
import mediaBreakpointOnly from './mediaBreakpointOnly';
import mediaBreakpointUp from './mediaBreakpointUp';
import platform from './platform';

const mixins = {
  'media-breakpoint-between': mediaBreakpointBetween,
  'media-breakpoint-down': mediaBreakpointDown,
  'media-breakpoint-only': mediaBreakpointOnly,
  'media-breakpoint-up': mediaBreakpointUp,
  platform,
};

export default mixins;
