import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import data from '../data/audienceComparison.json';
import './SectionAudienceComparison.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function SectionAudienceComparison() {
  const [activeCategory, setActiveCategory] = useState('Sexo');
  const [activePlayer, setActivePlayer] = useState('spotify');

  const categories = [...new Set(data.map(d => d.category))];
  const players = [
    { id: 'spotify', name: 'Spotify', color: '#1DB954' },
    { id: 'amazon', name: 'Amazon Music', color: '#509BF5' },
    { id: 'deezer', name: 'Deezer', color: '#A238FF' },
    { id: 'youtube', name: 'YouTube Music', color: '#FF0000' },
    { id: 'mercado', name: 'Média do Mercado', color: '#888888' }
  ];

  const chartData = useMemo(() => {
    const filteredData = data.filter(d => d.category === activeCategory);
    
    return {
      labels: filteredData.map(d => d.item),
      datasets: [
        {
          label: 'Média do Mercado',
          data: filteredData.map(d => d.mercado.parcela),
          backgroundColor: '#888888',
          borderRadius: 4,
        },
        {
          label: 'Spotify',
          data: filteredData.map(d => d.spotify.parcela),
          backgroundColor: '#1DB954',
          borderRadius: 4,
        },
        {
          label: 'Amazon Music',
          data: filteredData.map(d => d.amazon.parcela),
          backgroundColor: '#509BF5',
          borderRadius: 4,
        },
        {
          label: 'Deezer',
          data: filteredData.map(d => d.deezer.parcela),
          backgroundColor: '#A238FF',
          borderRadius: 4,
        },
        {
          label: 'YouTube Music',
          data: filteredData.map(d => d.youtube.parcela),
          backgroundColor: '#FF0000',
          borderRadius: 4,
        }
      ],
    };
  }, [activeCategory]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#fff',
          font: { family: 'Inter', size: 14 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#b3b3b3',
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += (context.parsed.y * 100).toFixed(1) + '%';
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        grid: { color: '#282828', display: false },
        ticks: { color: '#b3b3b3', font: { family: 'Inter' } }
      },
      y: {
        grid: { color: '#282828' },
        ticks: { 
          color: '#b3b3b3', 
          font: { family: 'Inter' },
          callback: function(value) {
             return (value * 100).toFixed(0) + '%';
          }
        }
      }
    }
  };

  const getInsightText = () => {
    if (activeCategory === 'Sexo') {
      return "Podemos observar que o Deezer (60%) e o Spotify (54%) possuem bases majoritariamente masculinas. O Amazon Music é o único player com dominância feminina (52%). O YouTube Music e a Média do Mercado apresentam maior equilíbrio (55% e 52% masculino, respectivamente).";
    }
    if (activeCategory === 'Idade') {
      return "O Spotify lidera a adesão entre o público mais jovem até 24 anos. O Deezer detém uma concentração fortíssima (35%) no público de 25-34 anos. Já o Amazon Music possui a base com o viés mais maduro, sendo muito forte nas faixas acima de 35 anos em comparação à concorrência.";
    }
    if (activeCategory === 'Status parental') {
      return "O Amazon Music é a plataforma com a maior adoção por usuários com filhos (35%), muito alinhada com o comportamento macro do mercado (36%), puxado por ecossistemas domésticos (Alexa). Spotify, Deezer e YouTube penetram mais agressivamente em lares sem filhos.";
    }
    if (activeCategory === 'Área geográfica') {
      return "A média geral do mercado reporta cerca de 20% do volume de streaming focado em São Paulo. O Deezer apresenta a maior concentração demográfica aqui (27% de sua base em SP), seguido pelo Spotify (25%), enquanto YouTube e Amazon Music são mais descentralizados.";
    }
    return "";
  };

  // --- Individual Player Visualizations ---
  const activePlayerData = useMemo(() => {
    const pColor = players.find(p => p.id === activePlayer)?.color || '#1DB954';
    const getCatData = (catName) => data.filter(d => d.category === catName).map(d => ({ label: d.item, value: d[activePlayer].parcela }));
    
    const sexo = getCatData('Sexo');
    const idade = getCatData('Idade');
    const parental = getCatData('Status parental');
    const geo = getCatData('Área geográfica').sort((a,b) => b.value - a.value).slice(0, 4);

    const createDoughnut = (catData) => ({
      labels: catData.map(d => d.label),
      datasets: [{
        data: catData.map(d => d.value),
        backgroundColor: [pColor, 'rgba(255,255,255,0.1)'],
        borderWidth: 0,
      }]
    });

    const createBar = (catData) => ({
      labels: catData.map(d => d.label),
      datasets: [{
        data: catData.map(d => d.value),
        backgroundColor: pColor,
        borderRadius: 4,
      }]
    });

    return {
      color: pColor,
      sexoObj: createDoughnut(sexo),
      idadeObj: createBar(idade),
      parentalObj: createDoughnut(parental),
      geoObj: createBar(geo)
    };
  }, [activePlayer]);

  const playerBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
         callbacks: {
           label: (context) => ' ' + (context.parsed.y * 100).toFixed(1) + '%'
         }
      }
    },
    scales: {
      x: { ticks: { color: '#b3b3b3', font: { family: 'Inter', size: 10 } }, grid: { display: false } },
      y: { display: false }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right', labels: { color: '#b3b3b3', font: { family: 'Inter', size: 10 }, boxWidth: 10 } },
      tooltip: {
         callbacks: {
           label: (context) => ' ' + (context.parsed * 100).toFixed(1) + '%'
         }
      }
    },
    cutout: '70%',
  };

  return (
    <section id="audience-comparison" className="audience-comparison-section">
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title">Análise Competitiva: Audiência</h2>
        <p className="section-subtitle">Spotify vs Concorrência (Insights de Público-Alvo)</p>
      </div>

      <div className="controls-container">
        {categories.map(cat => (
          <button 
            key={cat}
            className={`control-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div 
        className="glass-panel"
        style={{ height: '400px', padding: '2rem', borderRadius: '16px' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        key={activeCategory} // Force re-animation on change
      >
        <Bar data={chartData} options={options} />
      </motion.div>

      <motion.div 
        className="insights-summary"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h4>Insight Estratégico</h4>
        <p>{getInsightText()}</p>
      </motion.div>

      <div style={{ marginTop: '5rem' }}>
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <h3 className="section-title" style={{ fontSize: '1.8rem' }}>Deep Dive: Raio-X por Player</h3>
          <p className="section-subtitle">Visão isolada do perfil demográfico de cada plataforma</p>
        </div>

        <div className="controls-container">
          {players.map(p => (
            <button 
              key={p.id}
              className={`control-btn ${activePlayer === p.id ? 'active' : ''}`}
              onClick={() => setActivePlayer(p.id)}
              style={activePlayer === p.id ? { background: p.color, borderColor: p.color, color: p.id === 'mercado' ? '#fff' : '#000' } : {}}
            >
              {p.name}
            </button>
          ))}
        </div>

        <motion.div 
          className="player-dashboard-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          key={activePlayer} 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}
        >
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px', height: '240px', display: 'flex', flexDirection: 'column' }}>
            <h5 style={{ color: '#fff', marginBottom: '1rem', textAlign: 'center', fontFamily: 'Inter', fontWeight: 500 }}>Sexo</h5>
            <div style={{ flex: 1, position: 'relative' }}>
              <Doughnut data={activePlayerData.sexoObj} options={doughnutOptions} />
            </div>
          </div>
          
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px', height: '240px', display: 'flex', flexDirection: 'column' }}>
            <h5 style={{ color: '#fff', marginBottom: '1rem', textAlign: 'center', fontFamily: 'Inter', fontWeight: 500 }}>Status Parental</h5>
            <div style={{ flex: 1, position: 'relative' }}>
              <Doughnut data={activePlayerData.parentalObj} options={doughnutOptions} />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px', height: '240px', display: 'flex', flexDirection: 'column' }}>
            <h5 style={{ color: '#fff', marginBottom: '1rem', textAlign: 'center', fontFamily: 'Inter', fontWeight: 500 }}>Idade</h5>
            <div style={{ flex: 1, position: 'relative' }}>
              <Bar data={activePlayerData.idadeObj} options={playerBarOptions} />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px', height: '240px', display: 'flex', flexDirection: 'column' }}>
            <h5 style={{ color: '#fff', marginBottom: '1rem', textAlign: 'center', fontFamily: 'Inter', fontWeight: 500 }}>Geografia (Top 4)</h5>
            <div style={{ flex: 1, position: 'relative' }}>
              <Bar data={activePlayerData.geoObj} options={playerBarOptions} />
            </div>
          </div>
        </motion.div>
        <div className="card-source-tag" style={{ marginTop: '2rem', textAlign: 'right' }}>
          Fonte: Google Insights Finder (Demografia e Interesses, Brasil)
        </div>
      </div>
    </section>
  );
}
