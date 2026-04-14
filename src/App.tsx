/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Biography } from './pages/Biography';
import { Gallery } from './pages/Gallery';
import { Relationships } from './pages/Relationships';
import { Quotes } from './pages/Quotes';
import { Media } from './pages/Media';
import { Login } from './admin/Login';
import { Dashboard } from './admin/Dashboard';
import { storage } from './services/storage';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  if (!storage.isLoggedIn()) {
    return <Navigate to="/admin" replace />;
  }
  return <>{children}</>;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/biography" element={<Biography />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/relationships" element={<Relationships />} />
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/media" element={<Media />} />
          
          <Route path="/admin" element={<Login />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </Router>
  );
}
