import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ShowcaseBootstrap from '../pages/showcasebootstrap';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Ruta principal */}
      <Route path="/" element={<ShowcaseBootstrap />} />

      {/* Ruta 404 (opcional) */}
      <Route path="*" element={<div>Página no encontrada</div>} />
    </Routes>
  );
};

export default AppRoutes;