import { Animated } from 'react-native';
import { createScrollView } from '../ScrollView';

// ScrollView with support for animated values in the style.
const AnimatedScrollView = createScrollView(Animated.ScrollView);

export default AnimatedScrollView;
