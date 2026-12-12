import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import AppRoutes from './routes/AppRoutes';
import useSmoothScroll from './hooks/useSmoothScroll';
import 'lenis/dist/lenis.css';
import './styles/global.css';
import './styles/motion.css';
import './styles/legal.css';

function App() {
  useSmoothScroll();

  return (
    <BrowserRouter>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
