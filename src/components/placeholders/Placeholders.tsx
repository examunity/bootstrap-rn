import React from 'react';
import type { ViewProps, ViewRef } from '../View';
import PlaceholdersView from './internals/PlaceholdersView';
import type { PlaceholderAnimation } from './PlaceholderAnimation';

export interface PlaceholdersProps extends ViewProps {
  animation?: PlaceholderAnimation;
}

// Animates all placeholders inside of it.
function Placeholders(props: PlaceholdersProps & React.RefAttributes<ViewRef>) {
  return <PlaceholdersView {...props} />;
}

export default Placeholders;
