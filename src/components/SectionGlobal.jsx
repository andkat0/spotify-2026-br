import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { Globe2, Users, Mic, BookOpen, Users2, Headphones, Sparkles, Tv } from 'lucide-react';
import './SectionGlobal.css';

const chartData = [
  { name: 'MAUs', '2022': 489, '2023': 602, '2024': 680, '2025': 750 },
  { name: 'Premium', '2022': 205, '2023': 236, '2024': 252, '2025': 290 },
  { name: 'Horas (Bi)', '2022': 132, '2023': 165, '2024': 198, '2025': 240 },
];

export default function SectionGlobal() {
  return (
    <section id="global">
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 className="section-title">Spotify: Liderança e Evolução Global (2022-2025)</h2>
        <p className="section-subtitle">O contexto macro do mercado de áudio antes do aprofundamento estratégico regional do Brasil.</p>
      </div>

      <div className="global-container glass-panel">
        <div className="global-grid">

          {/* Coluna 1: Alcance e Crescimento */}
          <motion.div 
            className="global-col reach-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="col-title">Alcance Global e Crescimento</h3>
            
            <div className="impact-stat">
              <div className="stat-value">750M</div>
              <div className="stat-label">DE USUÁRIOS ATIVOS</div>
              <div className="stat-desc">Crescimento contínuo atingindo a marca de 750 milhões de ouvintes no final de 2025.</div>
            </div>

            <div className="impact-stat">
              <div className="stat-value">290M</div>
              <div className="stat-label">ASSINANTES PREMIUM</div>
              <div className="stat-desc">Adoção forte de novos tiers sustentou a base paga em escalada de margem global (2025).</div>
            </div>

            <div className="market-presence">
              <Globe2 size={40} className="globe-icon" />
              <div>
                <h4>PRESENÇA EM 184 MERCADOS</h4>
                <p>Operação global massiva com foco recente em expansão na América Latina e Ásia.</p>
              </div>
            </div>
          </motion.div>

          {/* Coluna 2: Gráfico BarChart Central */}
          <motion.div 
            className="global-col chart-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 20 }}>
                <defs>
                  <linearGradient id="color2022" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2A75D3" stopOpacity={1} />
                    <stop offset="95%" stopColor="#1C5299" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="color2023" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1ED760" stopOpacity={1} />
                    <stop offset="95%" stopColor="#148F40" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="color2024" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A238FF" stopOpacity={1} />
                    <stop offset="95%" stopColor="#5A1C96" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="color2025" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFC864" stopOpacity={1} />
                    <stop offset="95%" stopColor="#E67D00" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: '#fff', fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--text-secondary)" axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.02)'}}
                  contentStyle={{ backgroundColor: 'rgba(20,20,20,0.9)', borderColor: 'var(--border-color)', borderRadius: '10px', color: '#fff' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ paddingTop: '10px' }} />
                <Bar dataKey="2022" fill="url(#color2022)" radius={[6, 6, 0, 0]} barSize={25}>
                  {chartData.map((entry, index) => (
                     <Cell key={`cell-2022-${index}`} />
                  ))}
                </Bar>
                <Bar dataKey="2023" fill="url(#color2023)" radius={[6, 6, 0, 0]} barSize={25}>
                  {chartData.map((entry, index) => (
                     <Cell key={`cell-2023-${index}`} />
                  ))}
                </Bar>
                <Bar dataKey="2024" fill="url(#color2024)" radius={[6, 6, 0, 0]} barSize={25}>
                  {chartData.map((entry, index) => (
                     <Cell key={`cell-2024-${index}`} />
                  ))}
                </Bar>
                <Bar dataKey="2025" fill="url(#color2025)" radius={[6, 6, 0, 0]} barSize={25}>
                  {chartData.map((entry, index) => (
                     <Cell key={`cell-2025-${index}`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="chart-footer-label">Evolução em Milhões (E Horas em Bilhões)</div>
          </motion.div>

          {/* Coluna 3: Ecossistema de Conteúdo */}
          <motion.div 
            className="global-col ecosystem-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="col-title" style={{ textAlign: 'right' }}>Ecossistema de Conteúdo</h3>

            <div className="ecosystem-card">
              <Tv size={32} className="eco-icon" />
              <div className="eco-content">
                <h4>Crescimento em Vídeo Podcasts</h4>
                <p>Mais de <strong>300 mil shows</strong> agora possuem suporte nativo a vídeo globalmente, dominando a atenção visual da Geração Z.</p>
                <div className="card-source-tag">Fonte: Creator Report Global (2024)</div>
              </div>
            </div>

            <div className="ecosystem-card">
              <Headphones size={32} className="eco-icon" />
              <div className="eco-content">
                <h4>Expansão Áudio Hi-Res (Lossless)</h4>
                <p>Movimentação no mercado de audiófilos com a estrutura técnica do <strong>Tier 'Supremium'</strong>, elevando limites de ARPU em blocos desenvolvidos.</p>
                <div className="card-source-tag">Fonte: Investor Update (2025)</div>
              </div>
            </div>

            <div className="ecosystem-card">
              <Sparkles size={32} className="eco-icon" />
              <div className="eco-content">
                <h4>Discovery Guiado por Gen AI</h4>
                <p>O <strong>AI DJ</strong> e Playlists geradas por *prompts* atingiram abrangência no Brasil, monopolizando a retenção e descobrimento passivo.</p>
                <div className="card-source-tag">Fonte: Spotify Newsroom (Q4 2025)</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
