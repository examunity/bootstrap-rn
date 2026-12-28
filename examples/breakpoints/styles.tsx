import React from 'react';
import { css, StyleSheet, Text, View } from 'bootstrap-rn';

const styles = StyleSheet.create({
  box: css`
    padding: $spacer;
    background-color: $info-bg-subtle;

    @include media-breakpoint-up(sm) {
      padding: $spacer * 3;
      background-color: $success-bg-subtle;
    }
  `,
});

export default function BreakpointsStyles() {
  return (
    <View style={styles.box}>
      <Text>The padding and the color change from sm up.</Text>
    </View>
  );
}
