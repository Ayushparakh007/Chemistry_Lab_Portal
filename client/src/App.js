import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';

// Pages
import Home from './pages/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentExperiments from './pages/student/StudentExperiments';
import CreateExperiment from './pages/student/CreateExperiment';
import ViewExperiment from './pages/student/ViewExperiment';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherExperiments from './pages/teacher/TeacherExperiments';
import ReviewExperiment from './pages/teacher/ReviewExperiment';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Student Routes */}
              <Route 
                path="/student/dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <Layout><StudentDashboard /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/experiments" 
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <Layout><StudentExperiments /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/experiments/new" 
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <Layout><CreateExperiment /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/experiments/:id" 
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <Layout><ViewExperiment /></Layout>
                  </ProtectedRoute>
                } 
              />

              {/* Teacher Routes */}
              <Route 
                path="/teacher/dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['teacher']}>
                    <Layout><TeacherDashboard /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/experiments" 
                element={
                  <ProtectedRoute allowedRoles={['teacher']}>
                    <Layout><TeacherExperiments /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/experiments/:id" 
                element={
                  <ProtectedRoute allowedRoles={['teacher']}>
                    <Layout><ReviewExperiment /></Layout>
                  </ProtectedRoute>
                } 
              />

              {/* Redirect authenticated users to appropriate dashboard */}
              <Route path="/dashboard" element={<Navigate to="/" replace />} />
              
              {/* 404 Route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
