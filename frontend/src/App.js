import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LiveMatches from './components/LiveMatches';
import MatchDetails from './components/MatchDetails';
import PlayerStats from './components/PlayerStats';
import './App.css';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Roboto', sans-serif;
`;

const MainContent = styled.main`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

function App() {
  return (
    <AppContainer>
      <Router>
        <Header />
        <MainContent>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/live" element={<LiveMatches />} />
            <Route path="/match/:id" element={<MatchDetails />} />
            <Route path="/players" element={<PlayerStats />} />
          </Routes>
        </MainContent>
      </Router>
    </AppContainer>
  );
}

export default App;
