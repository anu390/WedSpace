import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Comparison from './components/Comparison/Comparison';
import OwnerDashboard from './components/OwnerDashboard/OwnerDashboard';
import AiConcierge from './components/AiConcierge/AiConcierge';
import Auth from './components/Auth/Auth';
import SearchPage from './components/SearchPage/SearchPage';
import './index.css';
import './i18n';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main style={{ marginTop: '70px', padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/compare" element={<Comparison />} />
            <Route path="/dashboard" element={<OwnerDashboard />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </main>
        <AiConcierge />
      </div>
    </Router>
  );
}

export default App;
