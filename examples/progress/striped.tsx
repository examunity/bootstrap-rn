import React from 'react';
import { Progress } from 'bootstrap-rn';

export default function ProgressStriped() {
  return (
    <>
      <Progress styleName="mb-3">
        <Progress.Bar value={25} striped />
      </Progress>
      <Progress>
        <Progress.Bar value={75} striped animated styleName="bg-success" />
      </Progress>
    </>
  );
}
