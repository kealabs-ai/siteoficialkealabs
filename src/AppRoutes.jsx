import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './landing/LandingPage';
import ProtectedRoute from './components/ProtectedRoute';
import ClientApp from './pages/ClientApp';
import LoginPage from './modules/login/pages/LoginPage';
import DashboardPage from './modules/dashboard/pages/DashboardPage';
import UsuariosPage from './modules/usuarios/pages/UsuariosPage';
import RelatoriosPage from './modules/relatorios/pages/RelatoriosPage';
import HomePage from './modules/home/pages/HomePage';
import OrcamentosPage from './modules/orcamentos/pages/OrcamentosPage';
import CtoKea from './pages/CtoKea';
import PrivacidadePage from './pages/PrivacidadePage';

// Definição de rotas, separada do roteador para ser reutilizada na pré-renderização.
export default function AppRoutes() {
  return (
    <Routes>
      {/* Rota de Login (pública) */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rotas Protegidas - Módulos */}
      <Route
        path="/home/*"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/usuarios"
        element={
          <ProtectedRoute>
            <UsuariosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/relatorios"
        element={
          <ProtectedRoute>
            <RelatoriosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/configuracoes"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orcamentos"
        element={
          <ProtectedRoute>
            <OrcamentosPage />
          </ProtectedRoute>
        }
      />

      {/* Rotas legadas */}
      <Route path="/app/login" element={<ClientApp />} />
      <Route path="/app/dashboard" element={<ClientApp />} />

      {/* Página de portfólio profissional */}
      <Route path="/ctokea" element={<CtoKea />} />

      {/* Política de privacidade (provisória) */}
      <Route path="/privacidade" element={<PrivacidadePage />} />

      {/* Rota principal do site */}
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
}
