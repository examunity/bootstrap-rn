import React from 'react';
import { Progress } from 'bootstrap-rn';

export default function ProgressBasic() {
  return (
    <>
      <Progress styleName="mb-3">
        <Progress.Bar value={25} />
      </Progress>
      <Progress styleName="mb-3">
        <Progress.Bar value={50} styleName="bg-success">
          50%
        </Progress.Bar>
      </Progress>
      <Progress min={10} max={50}>
        <Progress.Bar value={30} styleName="bg-danger" />
      </Progress>
    </>
  );
}
