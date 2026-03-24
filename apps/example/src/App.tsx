import React from 'react';

import { FormilyBuilder, FormilyProvider } from '@ykd/formily';

const App: React.FC = () => {
  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      }}
    >
      <FormilyProvider>
        <FormilyBuilder
          onSave={async () => {
            await new Promise((resolve) => {
              setTimeout(() => {
                resolve(true);
              }, 3000);
            });
          }}
        />
      </FormilyProvider>
    </div>
  );
};

export default App;
