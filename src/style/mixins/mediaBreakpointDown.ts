import type { MixinStyleScope } from '../transform';
import type { InteractionState, Viewport } from '../../types';

const mediaBreakpointDown = {
  include() {
    return true;
  },
  apply(scope: MixinStyleScope, { media }: InteractionState) {
    return media.down(scope.args[0] as Viewport);
  },
};

export default mediaBreakpointDown;
