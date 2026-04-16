import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ValidationPlayground } from './components/dashboard/ValidationPlayground';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <StrictMode>
    <ValidationPlayground />
  </StrictMode>
);
