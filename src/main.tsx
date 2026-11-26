import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './app';
import { DataStoreProvider } from './data/data-store';
import { createLocalDataStore } from './data/local-store';
import { createRemoteDataStore } from './data/remote-store';
import './index.css';

const hasFirebaseConfig = import.meta.env.VITE_FIREBASE_API_KEY;
const dataStore = hasFirebaseConfig ? createRemoteDataStore() : createLocalDataStore();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DataStoreProvider store={dataStore}>
      <App />
    </DataStoreProvider>
  </React.StrictMode>,
);
