import React from 'react';

import { FormilyBuilder, FormilyProvider } from '@ykd/formily';

const App: React.FC = () => {
  return (
    <FormilyProvider>
      <FormilyBuilder />
    </FormilyProvider>
  );
};

export default App;
