import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';


function reportWebVitals(metric) {
  console.log('Performance:', metric);
}

const root = ReactDOM.createRoot(
  document.getElementById('root'),
  {
 
    unstable_concurrentUpdatesByDefault: true
  }
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Measure performance
reportWebVitals();
