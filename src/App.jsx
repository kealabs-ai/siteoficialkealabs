import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './styles/global.css';
import useSmoothScroll from './hooks/useSmoothScroll';
import AppRoutes from './AppRoutes';

function App() {
  useSmoothScroll();
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
