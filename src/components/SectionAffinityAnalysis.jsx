import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import data from '../data/affinityComparison.json';

export default function SectionAffinityAnalysis() {
  return (
    <section id="affinity-analysis" style={{ padding: '4rem 2rem' }}>
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title">Análise de Afinidade de Nicho (Index)</h2>
        <p className="section-subtitle">Onde estamos perdendo audiência *Premium*? (Spotify vs Rivais)</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        <motion.div 
          className="glass-panel"
          style={{ padding: '2rem', borderRadius: '16px', height: '400px' }}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ marginBottom: '1rem', color: '#fff', fontSize: '1.2rem', textAlign: 'center' }}>Domínio em Cultura de Nicho (Bar Chart)</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#282828" />
              <XAxis dataKey="name" stroke="#b3b3b3" />
              <YAxis stroke="#b3b3b3" />
              <RechartsTooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#282828', color: '#fff' }} itemStyle={{ color: '#fff' }} />
              <Legend />
              <Bar dataKey="Spotify" fill="#1DB954" radius={[4, 4, 0, 0]} />
              <Bar dataKey="YouTube Music" fill="#FF0000" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Deezer" fill="#A238FF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Amazon Music" fill="#509BF5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div 
          className="glass-panel"
          style={{ padding: '2rem', borderRadius: '16px', height: '400px' }}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 style={{ marginBottom: '1rem', color: '#fff', fontSize: '1.2rem', textAlign: 'center' }}>Vazamento de Audiófilos para YouTube Music</h3>
          <ResponsiveContainer width="100%" height="90%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
              <PolarGrid stroke="#282828" />
              <PolarAngleAxis dataKey="name" stroke="#b3b3b3" tick={{ fill: '#b3b3b3', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 3]} stroke="#282828" />
              <Radar name="Spotify" dataKey="Spotify" stroke="#1DB954" fill="#1DB954" fillOpacity={0.4} />
              <Radar name="YouTube Music" dataKey="YouTube Music" stroke="#FF0000" fill="#FF0000" fillOpacity={0.4} />
              <RechartsTooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#282828', color: '#fff' }} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div 
        className="insights-data-box glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ marginTop: '2rem', padding: '1.5rem', borderLeft: '4px solid #FF0000', backgroundColor: 'rgba(255, 0, 0, 0.05)' }}
      >
        <h4 style={{ color: '#fff', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          ⚠️ Alerta Executivo: Fuga de High-LTV
        </h4>
        <p style={{ color: '#b3b3b3', lineHeight: '1.5' }}>
          Apesar do Spotify liderar na atração demográfica jovem (18-24 anos) e ter uma base muito fiel ao nicho <strong style={{color: '#fff'}}>Indie Rock (índice 2.66)</strong>, os dados do Google Insights mostram que o <strong style={{color: '#FF0000'}}>YouTube Music (2.76)</strong> já nos superou na atração de <strong style={{color: '#fff'}}>Audiófilos (nós temos 2.68)</strong>. Os críticos de música estão vazando o que prejudica diretamente o lançamento de features como <strong style={{color: '#1DB954'}}>Spotify Hi-Fi / Supremium</strong>. 
        </p>
      </motion.div>
      
      <div className="card-source-tag" style={{ marginTop: '2rem', textAlign: 'right' }}>
        Fonte: Google Insights Finder (Análise de Nicho/Afinidade, Brasil)
      </div>
    </section>
  );
}
