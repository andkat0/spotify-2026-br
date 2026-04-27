import React from 'react';
import HeaderNav from './components/HeaderNav';
import Hero from './components/Hero';
import SectionGlobal from './components/SectionGlobal';
import SectionNews from './components/SectionNews';
import SectionSearch from './components/SectionSearch';
import SectionReport from './components/SectionReport';
import SectionStrategy from './components/SectionStrategy';
import SectionInsightsChart from './components/SectionInsightsChart';
import SectionAudienceComparison from './components/SectionAudienceComparison';
import SectionAffinityAnalysis from './components/SectionAffinityAnalysis';
import SectionPnL from './components/SectionPnL';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <HeaderNav />
      <Hero />
      <main>
        <SectionGlobal />
        <SectionReport />
        <SectionNews />
        <SectionSearch />
        <SectionInsightsChart />
        <SectionAudienceComparison />
        <SectionAffinityAnalysis />
        <SectionStrategy />
        <SectionPnL />
      </main>
      <footer className="glass-panel" style={{ margin: '2rem', padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>Spotify 2026 BR Update - Confidencial</p>
      </footer>
    </div>
  );
}

export default App;
