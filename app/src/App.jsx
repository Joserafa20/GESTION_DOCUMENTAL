import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RadicacionEntrada from './pages/RadicacionEntrada';
import GestionDocumental from './pages/GestionDocumental';
import TablasRetencion from './pages/TablasRetencion';
import ExpedienteDetalle from './pages/ExpedienteDetalle';
import ReportesAnalitica from './pages/ReportesAnalitica';

// Placeholder components for other pages
const Placeholder = ({ title }) => (
  <div className="flex flex-col gap-6">
    <h1 className="font-h2 text-h2 text-primary font-bold">{title}</h1>
    <div className="bg-surface-container-lowest border border-[#E6E6E6] rounded-xl p-12 flex flex-col items-center justify-center text-center">
      <span className="notranslate material-symbols-outlined text-[64px] text-outline mb-4" translate="no">construction</span>
      <h2 className="font-h3 text-h3 text-on-surface mb-2">Página en Construcción</h2>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
        Estamos trabajando para integrar el diseño de Stitch en este módulo institucional.
      </p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/radicacion" element={<RadicacionEntrada />} />
          <Route path="/gestion" element={<GestionDocumental />} />
          <Route path="/trd" element={<TablasRetencion />} />
          <Route path="/expedientes" element={<ExpedienteDetalle />} />
          <Route path="/reportes" element={<ReportesAnalitica />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
