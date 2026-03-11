import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { ThemeProvider } from './context/ThemeContext.jsx';

// Load performance optimizer in development
if (import.meta.env.DEV) {
  import('./utils/performanceOptimizer.js').then(() => {
    console.log('🚀 Performance tools loaded! Run window.testPerformance()');
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
