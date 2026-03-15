import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/app/Dashboard';
import AbsensiKaryawan from './pages/app/AbsensiKaryawan';
import AbsensiSiswa from './pages/app/AbsensiSiswa';
import DataSiswa from './pages/app/DataSiswa';
import UserManagement from './pages/app/UserManagement';
import RekapKaryawan from './pages/app/rekap/RekapKaryawan';
import RekapSiswa from './pages/app/rekap/RekapSiswa';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected App Routes */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="absensi-karyawan" element={<AbsensiKaryawan />} />
            <Route path="absensi-siswa" element={<AbsensiSiswa />} />
            <Route path="rekap/karyawan" element={<RekapKaryawan />} />
            <Route path="rekap/siswa" element={<RekapSiswa />} />
            <Route path="data-siswa" element={<DataSiswa />} />
            <Route path="users" element={<UserManagement />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
