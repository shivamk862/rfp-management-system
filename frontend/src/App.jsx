import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CreateRFP from './pages/CreateRFP';
import VendorManagement from './pages/VendorManagement';
import RFPDetail from './pages/RFPDetail';
import Comparison from './pages/Comparison';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create-rfp" element={<CreateRFP />} />
        <Route path="/vendors" element={<VendorManagement />} />
        <Route path="/rfp/:id" element={<RFPDetail />} />
        <Route path="/comparison/:id" element={<Comparison />} />
      </Routes>
    </Router>
  );
}

export default App;
