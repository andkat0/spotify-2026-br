import React, { useState, useEffect } from 'react';
import './HeaderNav.css';

const sections = [
  { id: 'global', label: 'Visão Global' },
  { id: 'report', label: 'Report BR' },
  { id: 'news', label: 'Radar de Notícias' },
  { id: 'search', label: 'Tendências (Search)' },
  { id: 'insights-chart', label: 'Público-Alvo' },
  { id: 'audience-comparison', label: 'Demografia' },
  { id: 'affinity-analysis', label: 'Afinidades' },
  { id: 'strategy', label: 'Plano de Ação' },
  { id: 'pnl', label: 'P&L 2025' }
];

export default function HeaderNav() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      let current = '';
      for (let section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust threshold so that when the element is near the top it gets activated
          if (rect.top <= 150) {
            current = section.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for the fixed header
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="header-nav">
      <div className="header-nav-container">
        <div className="header-logo">
          <span style={{ color: '#1DB954', fontWeight: 'bold' }}>Spotify</span> 2026
        </div>
        <ul className="header-links">
          {sections.map(sec => (
            <li key={sec.id}>
              <button 
                className={activeSection === sec.id ? 'active' : ''} 
                onClick={() => scrollTo(sec.id)}
              >
                {sec.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
