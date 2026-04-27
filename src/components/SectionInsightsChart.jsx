import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';
import rawDataAll from '../data/allChartData.json';
import './SectionInsightsChart.css';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend);

const colors = [
  '#1DB954', '#1ED760', '#F573A0', '#509BF5', '#FFC864', '#B49BC8', '#FF6437', '#E8115B'
];

const quadrantsPlugin = {
  id: 'quadrants',
  beforeDraw(chart) {
    const { ctx, chartArea: { left, top, right, bottom }, scales: { x, y } } = chart;
    
    let visibleX = [];
    let visibleY = [];
    
    chart.data.datasets.forEach((dataset, i) => {
      if (chart.isDatasetVisible(i)) {
        dataset.data.forEach(d => {
          visibleX.push(d.x);
          visibleY.push(d.y);
        });
      }
    });
    
    if (visibleX.length === 0) return;
    
    function getMedian(arr) {
      const sorted = arr.slice().sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }
    
    const medianX = getMedian(visibleX);
    const medianY = getMedian(visibleY);
    
    const xCenter = x.getPixelForValue(medianX);
    const yCenter = y.getPixelForValue(medianY);
    
    ctx.save();
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    
    // Vertical line
    if(xCenter >= left && xCenter <= right) {
      ctx.beginPath();
      ctx.moveTo(xCenter, top);
      ctx.lineTo(xCenter, bottom);
      ctx.stroke();
      
      ctx.fillStyle = '#1DB954';
      ctx.font = '12px Inter';
      ctx.textAlign = 'left';
      ctx.fillText('Mediana Penetração: ' + medianX.toFixed(2), xCenter + 5, top + 15);
    }
    // Horizontal line
    if(yCenter >= top && yCenter <= bottom) {
      ctx.beginPath();
      ctx.moveTo(left, yCenter);
      ctx.lineTo(right, yCenter);
      ctx.stroke();
      
      ctx.fillStyle = '#1DB954';
      ctx.font = '12px Inter';
      ctx.textAlign = 'right';
      ctx.fillText('Mediana Afinidade: ' + medianY.toFixed(2), right - 5, yCenter - 5);
    }
    
    ctx.font = "bold 14px Inter";
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
    ctx.textAlign = "center";
    
    if(xCenter > left && yCenter < bottom) ctx.fillText("NICHO DE ALTO LTV", (left + xCenter)/2, (top + yCenter)/2);
    if(xCenter < right && yCenter < bottom) ctx.fillText("CORE AUDIENCE", (xCenter + right)/2, (top + yCenter)/2);
    if(xCenter > left && yCenter > top) ctx.fillText("IRRELEVANTE / BAIXO FOCO", (left + xCenter)/2, (yCenter + bottom)/2);
    if(xCenter < right && yCenter > top) ctx.fillText("MAINSTREAM / TOPO DE FUNIL", (xCenter + right)/2, (yCenter + bottom)/2);
    
    ctx.restore();
  }
};

export default function SectionInsightsChart() {
  const [hiddenIndices, setHiddenIndices] = useState(new Set());
  const [selectedPlatform, setSelectedPlatform] = useState('Spotify');

  const platforms = useMemo(() => {
    return [...new Set(rawDataAll.map(d => d.platform))].sort();
  }, []);

  const rawData = useMemo(() => {
    return rawDataAll.filter(d => d.platform === selectedPlatform);
  }, [selectedPlatform]);

  const chartData = useMemo(() => {
    let categories = [...new Set(rawData.map(d => d.category))];
    let datasets = categories.map((cat, i) => ({
      label: cat,
      data: rawData.filter(d => d.category === cat).map(d => ({ x: d.x, y: d.y, label: d.label })),
      backgroundColor: colors[i % colors.length],
      borderColor: colors[i % colors.length],
      pointRadius: 5,
      pointHoverRadius: 8
    }));
    return { datasets };
  }, [rawData]);

  const visibleCategoriesData = useMemo(() => {
    let allVisibleData = [];
    chartData.datasets.forEach((dataset, i) => {
      if (!hiddenIndices.has(i)) {
        dataset.data.forEach(d => {
           allVisibleData.push({ ...d, category: dataset.label });
        });
      }
    });
    return allVisibleData;
  }, [chartData, hiddenIndices]);

  const { quadrants } = useMemo(() => {
    if (visibleCategoriesData.length === 0) return { quadrants: null };
    
    function getMedian(arr) {
      const sorted = arr.slice().sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }
    
    const medianX = getMedian(visibleCategoriesData.map(d => d.x));
    const medianY = getMedian(visibleCategoriesData.map(d => d.y));
    
    const n = []; 
    const c = []; 
    const m = []; 
    const i = []; 
    
    visibleCategoriesData.forEach(d => {
      if (d.x < medianX && d.y > medianY) n.push(d);
      else if (d.x >= medianX && d.y > medianY) c.push(d);
      else if (d.x >= medianX && d.y <= medianY) m.push(d);
      else i.push(d);
    });
    
    return { 
      quadrants: { niche: n, core: c, mainstream: m, irrelevant: i } 
    };
  }, [visibleCategoriesData]);

  const renderInsights = () => {
    if (!quadrants) return <p style={{ color: 'var(--text-secondary)' }}>Nenhum dado selecionado. Ative os filtros na legenda.</p>;
    
    // Sort array by a combined "Impact Score" evaluating both axes (Relevancy * Index)
    const getTop = (arr) => arr.sort((a, b) => (b.x * b.y) - (a.x * a.y)).slice(0, 3).map(d => d.label.split(' - ')[1] || d.label).join(", ");
    
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', background: 'rgba(29, 185, 84, 0.05)', borderRadius: '8px', border: '1px solid rgba(29, 185, 84, 0.2)' }}>
          <strong style={{ color: 'var(--accent-green)', display: 'block', marginBottom: '0.5rem' }}>🎯 Core Audience</strong>
          <span style={{ fontSize: '0.85rem', color: '#b3b3b3' }}>Volume firme e rentabilidade (LTV) consistente.<br/><br/><strong>Destaques:</strong> {getTop(quadrants.core) || 'Nenhum'}</span>
        </div>
        <div style={{ padding: '1rem', background: 'rgba(80, 155, 245, 0.05)', borderRadius: '8px', border: '1px solid rgba(80, 155, 245, 0.2)' }}>
          <strong style={{ color: '#509BF5', display: 'block', marginBottom: '0.5rem' }}>💎 Nicho de Alto LTV</strong>
          <span style={{ fontSize: '0.85rem', color: '#b3b3b3' }}>Volume menor, mas conversão extrema (Premium). Ideal para parcerias e upsell.<br/><br/><strong>Destaques:</strong> {getTop(quadrants.niche) || 'Nenhum'}</span>
        </div>
        <div style={{ padding: '1rem', background: 'rgba(255, 200, 100, 0.05)', borderRadius: '8px', border: '1px solid rgba(255, 200, 100, 0.2)' }}>
          <strong style={{ color: '#FFC864', display: 'block', marginBottom: '0.5rem' }}>📢 Mainstream (Topo de Funil)</strong>
          <span style={{ fontSize: '0.85rem', color: '#b3b3b3' }}>Atrai base (Awareness/Ads), mas requer cuidado para não inflar custo de aquisição (CAC).<br/><br/><strong>Destaques:</strong> {getTop(quadrants.mainstream) || 'Nenhum'}</span>
        </div>
        <div style={{ padding: '1rem', background: 'rgba(255, 100, 55, 0.05)', borderRadius: '8px', border: '1px solid rgba(255, 100, 55, 0.2)' }}>
          <strong style={{ color: '#FF6437', display: 'block', marginBottom: '0.5rem' }}>⚠️ Baixo Foco Estratégico</strong>
          <span style={{ fontSize: '0.85rem', color: '#b3b3b3' }}>Pouco volume e pouca afinidade corporativa.<br/><br/><strong>Destaques:</strong> {getTop(quadrants.irrelevant) || 'Nenhum'}</span>
        </div>
      </div>
    );
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: 'right', 
        labels: { color: '#fff' },
        onClick: (e, legendItem, legend) => {
          ChartJS.defaults.plugins.legend.onClick.call(legend, e, legendItem, legend);
          setHiddenIndices(prev => {
            const next = new Set(prev);
            if (next.has(legendItem.datasetIndex)) {
              next.delete(legendItem.datasetIndex);
            } else {
              next.add(legendItem.datasetIndex);
            }
            return next;
          });
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#1DB954',
        bodyColor: '#fff',
        callbacks: {
          label: function(context) {
            const item = context.raw;
            return item.label + ' (Rel: ' + item.x.toFixed(2) + ', Índ: ' + item.y.toFixed(2) + ')';
          }
        }
      }
    },
    scales: {
      x: {
        title: { display: true, text: 'Relevância (Volume/Penetração)', color: '#b3b3b3', font: {size: 14} },
        grid: { color: '#282828' },
        ticks: { color: '#b3b3b3' }
      },
      y: {
        title: { display: true, text: 'Índice (Afinidade de Nicho)', color: '#b3b3b3', font: {size: 14} },
        grid: { color: '#282828' },
        ticks: { color: '#b3b3b3' }
      }
    }
  };

  return (
    <section id="insights-chart" style={{ padding: '4rem 2rem' }}>
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title">Diagnóstico de Público-Alvo</h2>
        <p className="section-subtitle">Afinidade vs Penetração (Comparação de Concorrência)</p>
        
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          {platforms.map(platform => (
            <button
              key={platform}
              onClick={() => setSelectedPlatform(platform)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                border: 'none',
                background: selectedPlatform === platform ? 'var(--accent-green)' : 'rgba(255, 255, 255, 0.1)',
                color: selectedPlatform === platform ? '#000' : '#fff',
                cursor: 'pointer',
                fontWeight: selectedPlatform === platform ? 'bold' : 'normal',
                transition: 'all 0.2s ease',
              }}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>
      
      <motion.div 
        className="chart-container glass-panel"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Scatter data={chartData} options={options} plugins={[quadrantsPlugin]} />
      </motion.div>

      <motion.div 
        className="insights-data-box glass-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ marginTop: '2rem', padding: '1.5rem', borderLeft: '4px solid var(--accent-green)' }}
      >
        <h4 style={{ color: 'var(--accent-green)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          💡 Inteligência Dinâmica (Ajusta com Filtros)
        </h4>
        {renderInsights()}
      </motion.div>

      <motion.div 
        className="competitor-conclusions glass-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ marginTop: '2rem', padding: '2rem', background: 'rgba(0, 0, 0, 0.4)' }}
      >
        <h3 style={{ color: '#fff', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
          Conclusões Baseadas Estritamente no Gráfico (Relevância vs Índice)
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(255, 0, 0, 0.05)', borderRadius: '8px', border: '1px solid rgba(255, 0, 0, 0.2)' }}>
            <strong style={{ color: '#FF0000', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              Spotify vs YouTube Music
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              <strong>Foco em Produtores e Músicos:</strong> O gráfico mostra que a Core Audience do YouTube Music foca em Instrumentos (Guitarra Elétrica) e Música Indie/Soul. O grande diferencial deles aparece no quadrante "Nicho", onde possuem forte tração em <em>Equipamentos para DJs e Músicos Profissionais</em> (alta afinidade, menor volume), o que indica uso da plataforma como ferramenta de trabalho musical, não apenas consumo.
            </p>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(0, 168, 225, 0.05)', borderRadius: '8px', border: '1px solid rgba(0, 168, 225, 0.2)' }}>
            <strong style={{ color: '#00A8E1', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              Spotify vs Amazon Music
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              <strong>Afinidade Pop e Serviços Gráficos:</strong> O Amazon Music apresenta uma mediana de afinidade inferior à do Spotify (1.49 vs 1.82). Sua Core Audience (quadrante superior direito) é massivamente tracionada por <em>Dance-Pop, Indie Pop e Hip Hop</em>. No quadrante de nicho extremo, revelam interesses não-musicais, com picos em <em>Serviços de foto e vídeo</em>.
            </p>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(162, 56, 255, 0.05)', borderRadius: '8px', border: '1px solid rgba(162, 56, 255, 0.2)' }}>
            <strong style={{ color: '#A238FF', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              Spotify vs Deezer
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              <strong>Baixa Afinidade Musical Profunda:</strong> A Deezer apresenta a menor mediana de afinidade do mercado (1.31). Diferente do Spotify (onde a Core Audience foca em Indie/Cultura Underground), a Core Audience da Deezer foca em termos hiper-genéricos como <em>Guitarra Elétrica, Violão e Rock Alternativo</em>. Em Nicho (alto LTV), despontam interesses puramente utilitários como <em>Hospedagem na Web e Arquitetura</em>, mostrando ausência de engajamento subcultural de música.
            </p>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(29, 185, 84, 0.05)', borderRadius: '8px', border: '1px solid rgba(29, 185, 84, 0.2)' }}>
            <strong style={{ color: '#1DB954', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              A Posição Dominante do Spotify
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              <strong>Supremacia Subcultural (Indie):</strong> O Spotify mantém o maior engajamento profundo do mercado (mediana de Índice em 1.82). A Core Audience é inteiramente dominada pelo segmento Indie (<em>Música Indie, Indie Pop, Indie Rock</em>), provando ser a plataforma com os heavy-users de maior intenção e descobrimento musical, superando completamente o consumo genérico dos concorrentes.
            </p>
          </div>
        </div>
      </motion.div>
      
      <div className="card-source-tag" style={{ marginTop: '2rem', textAlign: 'right' }}>
        Fonte: Google Insights Finder (Matriz de Relevância vs Afinidade, Brasil)
      </div>
    </section>
  );
}
