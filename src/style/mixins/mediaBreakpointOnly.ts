import type { MixinStyleScope } from '../transform';
import type { InteractionState, Viewport } from '../../types';

const mediaBreakpointOnly = {
  include() {
    return true;
  },
  apply(scope: MixinStyleScope, { media }: InteractionState) {
    return media.only(scope.args[0] as Viewport);
  },
};

export default mediaBreakpointOnly;
