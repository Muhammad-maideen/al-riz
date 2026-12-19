import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { AdminProvider } from './context/AdminContext';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <OrderProvider>
          <AppRoutes />
        </OrderProvider>
      </AdminProvider>
    </BrowserRouter>
  );
}

export default App;
