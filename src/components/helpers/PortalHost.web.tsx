import React from 'react';
import { View } from 'react-native';

export interface PortalHostProps {
  name?: string;
}

const DEFAULT_PORTAL_HOST = 'INTERNAL_PRIMITIVE_DEFAULT_HOST_NAME';

// The host has the width of its container, because overlays like tooltips and
// popovers can't be wider than the host without wrapping their content.
const style = { position: 'absolute', left: 0, right: 0 } as const;

function PortalHost({ name = DEFAULT_PORTAL_HOST }: PortalHostProps) {
  return <View id={name} style={style} />;
}

export default PortalHost;
