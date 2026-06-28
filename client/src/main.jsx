import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <TaskProvider>
          <App />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                border: '3px solid #000',
                borderRadius: '2px',
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: '14px',
                boxShadow: '5px 5px 0px #000',
                background: 'var(--surface)',
                color: 'var(--text)',
              },
              success: {
                iconTheme: { primary: '#06D6A0', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#FF006E', secondary: '#fff' },
                style: { borderColor: '#FF006E' },
              },
            }}
          />
        </TaskProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
