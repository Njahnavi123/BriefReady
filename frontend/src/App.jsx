import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppShell } from '@/components/AppShell';
import LandingPage from '@/pages/LandingPage';
import ProjectsPage from '@/pages/ProjectsPage';
import NewProjectPage from '@/pages/NewProjectPage';
import ProjectPage from '@/pages/ProjectPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/new" element={<NewProjectPage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
      <Toaster
        theme="dark"
        position="bottom-left"
        richColors
        toastOptions={{
          style: {
            fontFamily: 'Inter, system-ui, sans-serif',
            background: '#0C252C',
            borderColor: '#1D434C',
            color: '#F8FAFC',
          },
        }}
      />
    </BrowserRouter>
  );
}
