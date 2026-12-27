import type { MixinStyleScope } from '../transform';
import type { InteractionState, Viewport } from '../../types';

const mediaBreakpointBetween = {
  include() {
    return true;
  },
  apply(scope: MixinStyleScope, { media }: InteractionState) {
    return media.between(scope.args[0] as Viewport, scope.args[1] as Viewport);
  },
};

export default mediaBreakpointBetween;
