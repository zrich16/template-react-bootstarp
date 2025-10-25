import React from 'react'

import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import './assets/styles/components/navbar.css';
// 👇 Scripts personalizados (no son módulos React, solo JS que se ejecuta)
import './assets/js/navbar.js';


import AppRoutes from './routes/AppRoutes.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
   <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>,
)
