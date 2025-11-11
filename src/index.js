import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { AuthProvider } from './context/AuthContext'; // ✅ Importamos el contexto

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>   {/* ✅ Envolvemos toda la app con el contexto */}
      <App />
    </AuthProvider>
  </React.StrictMode>
);

// Para medir rendimiento
reportWebVitals();
