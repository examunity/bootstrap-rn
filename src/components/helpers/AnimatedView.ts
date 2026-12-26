import { Animated } from 'react-native';
import { createView } from '../View';

// View with support for animated values in the style. Use css animations
// instead on web.
const AnimatedView = createView(Animated.View);

export default AnimatedView;
