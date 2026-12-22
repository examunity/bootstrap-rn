import React from 'react';

type PickerWebContextType = {
  optionStyle: object | null;
};

const PickerWebContext = React.createContext<PickerWebContextType | null>(null);

PickerWebContext.displayName = 'PickerWebContext';

export default PickerWebContext;
