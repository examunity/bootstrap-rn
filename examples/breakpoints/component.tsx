import React from 'react';
import { Breakpoint, Text } from 'bootstrap-rn';

export default function BreakpointsComponent() {
  return (
    <>
      <Breakpoint down="sm">
        <Text>Below sm</Text>
      </Breakpoint>
      <Breakpoint only="sm">
        <Text>Only sm</Text>
      </Breakpoint>
      <Breakpoint between={['sm', 'lg']}>
        <Text>From sm to lg</Text>
      </Breakpoint>
      <Breakpoint up="sm">
        <Text>From sm up</Text>
      </Breakpoint>
    </>
  );
}
