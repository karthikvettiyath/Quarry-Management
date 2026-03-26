import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { AdminDashboard, OperatorInterface, TransportPortal } from './pages/Dashboards';
import { ProductionAnalytics, DispatchManagement, UserAdministration } from './pages/AdminPages';
import { DailyLogs, OrderHistory } from './pages/SharedPages';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<DashboardLayout role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="production" element={<ProductionAnalytics />} />
          <Route path="dispatch" element={<DispatchManagement />} />
          <Route path="users" element={<UserAdministration />} />
        </Route>

        {/* Operator Routes */}
        <Route path="/operator" element={<DashboardLayout role="operator" />}>
          <Route index element={<OperatorInterface />} />
          <Route path="logs" element={<DailyLogs />} />
        </Route>

        {/* Transport Routes */}
        <Route path="/transport" element={<DashboardLayout role="transport" />}>
          <Route index element={<TransportPortal />} />
          <Route path="history" element={<OrderHistory />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
