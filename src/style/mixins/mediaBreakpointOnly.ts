import type { MixinStyleScope } from '../transform';
import { getUncheckedMedia } from '../media';
import type { InteractionState, Viewport } from '../../types';

const mediaBreakpointOnly = {
  include() {
    return true;
  },
  apply(scope: MixinStyleScope, { media }: InteractionState) {
    return getUncheckedMedia(media).only(scope.args[0] as Viewport);
  },
};

export default mediaBreakpointOnly;
