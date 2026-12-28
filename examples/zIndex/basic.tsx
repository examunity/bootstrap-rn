import React from 'react';
import { Text, View } from 'bootstrap-rn';

const LEVELS = ['3', '2', '1', '0', 'n1'];

export default function ZIndexBasic() {
  return (
    <View style={{ height: 150 }}>
      {LEVELS.map((level, index) => (
        <View
          key={level}
          styleName={`z-${level} position-absolute border bg-primary-subtle rounded align-items-end justify-content-end p-1`}
          style={{ top: index * 20, left: index * 30, width: 90, height: 70 }}
        >
          <Text>z-{level}</Text>
        </View>
      ))}
    </View>
  );
}
