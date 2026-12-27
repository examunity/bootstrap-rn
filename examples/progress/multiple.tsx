import React from 'react';
import { Progress } from 'bootstrap-rn';

export default function ProgressMultiple() {
  return (
    <Progress>
      <Progress.Bar value={30} />
      <Progress.Bar value={20} styleName="bg-info" />
    </Progress>
  );
}
