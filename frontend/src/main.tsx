import React from 'react';
import ReactDOM from 'react-dom/client';
import { Dashboard } from './pages/Dashboard';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <Dashboard />
  </React.StrictMode>
);
