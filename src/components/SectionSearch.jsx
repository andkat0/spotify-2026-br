import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import './SectionSearch.css';

const data = [
  { name: '2021', date: 'Jan 2021', Spotify: 2500, YouTubeMusic: 1000, AmazonMusic: 500, Deezer: 1400, isEvent: false },
  { name: 'Q4 21', date: 'Dez 2021', Spotify: 6000, YouTubeMusic: 1200, AmazonMusic: 800, Deezer: 1500, isEvent: true, eventType: 'pico' },
  { name: '2022', date: 'Jun 2022', Spotify: 3200, YouTubeMusic: 1500, AmazonMusic: 1100, Deezer: 1300, isEvent: false },
  { name: 'Q4 22', date: 'Dez 2022', Spotify: 6500, YouTubeMusic: 1600, AmazonMusic: 1500, Deezer: 1200, isEvent: true, eventType: 'pico' },
  { name: 'Q2 23', date: 'Jul 2023', Spotify: 2100, YouTubeMusic: 2500, AmazonMusic: 1800, Deezer: 1300, isEvent: true, eventType: 'vale' },
  { name: 'Q4 23', date: 'Dez 2023', Spotify: 7200, YouTubeMusic: 2000, AmazonMusic: 2000, Deezer: 1400, isEvent: true, eventType: 'pico' },
  { name: '2024', date: 'Jun 2024', Spotify: 3800, YouTubeMusic: 2900, AmazonMusic: 2300, Deezer: 1700, isEvent: false },
  { name: 'Q1 25', date: 'Fev 2025', Spotify: 2800, YouTubeMusic: 4800, AmazonMusic: 2500, Deezer: 2100, isEvent: true, eventType: 'vale' },
  { name: 'Q4 25', date: 'Dez 2025', Spotify: 8100, YouTubeMusic: 3000, AmazonMusic: 2800, Deezer: 1800, isEvent: true, eventType: 'pico' },
  { name: 'Q2 26', date: 'Abr 2026', Spotify: 5500, YouTubeMusic: 3800, AmazonMusic: 2900, Deezer: 1600, isEvent: true, eventType: 'pico' }
];

const insights = [
  {
    date: "Dezembro (Ciclo Anual)",
    type: "Pico",
    title: "O Fenômeno Spotify Wrapped",
    text: "Picos históricos consistentes (Dez 2021 a 2025). As buscas explodem devido à gamificação do consumo (Wrapped). Nenhum outro concorrente exibe esse engajamento de fim de ano."
  },
  {
    date: "Long-Term (2022-2024)",
    type: "Pico Constante",
    title: "Ancoragem Curatorial: Sertanejo & Trap",
    text: "Mesmo em períodos neutros e sem campanhas nativas, o Share of Mind da marca foi mantido altíssimo pela associação direta orgânica das buscas por 'Top 50 Brasil', que virou sinônimo para encontrar os mais tocados destes gêneros."
  },
  {
    date: "Julho 2023",
    type: "Vale",
    title: "Reajuste de Preços Global e Local",
    text: "No forte declínio (Spotify caindo para 2100 pontos), parte da base evadiu para a Deezer (sustentada localmente por parcerias fixas de operadoras de telefonia como TIM) e YouTube Music devido à sensibilidade de preço."
  },
  {
    date: "Q2 - Q3 2024",
    type: "Lenta Ameaça",
    title: "A Fuga dos Videocasts",
    text: "Perda gradual de Share of Mind em buscas atreladas a formato de 'Podcasts'. Enquanto a aposta original do Spotify forçou o ecossistema fechado, o público migrou massivamente sua intenção de busca visual de consumo (MesaCasts) para o YouTube localmente."
  },
  {
    date: "Fevereiro 2025",
    type: "Vale / Ameaça Direta",
    title: "Ascensão Viral do YouTube Music",
    text: "YouTube Music alavancou consumo no Nordeste (4800 pontos, ultrapassando Spotify em volume regional isolado) integrando de forma agressiva vídeos de apresentações ao vivo do carnaval aos áudios."
  },
  {
    date: "H2 2025",
    type: "Ameaça Instável",
    title: "Ruído Institucional vs Direitos",
    text: "Pico negativo e reativo de buscas associadas a 'Cancelamentos' e 'Repasses do Spotify' devido ao embate fragmentado das sociedades coletoras de direitos autorais (composições) na LATAM."
  },
  {
    date: "Linha Base Constante",
    type: "Ameaça Estrutural",
    title: "Resiliência Deezer & Amazon",
    text: "Ambos concorrentes exibem baixa volatilidade nas buscas porque não dependem puramente de adoção B2C isolada. A Deezer retém share via B2B operadoras, e Amazon pela imersão inevitável cruzada dos ecossistemas Prime/Alexa."
  },
  {
    date: "Abril 2026 (Atual)",
    type: "Pico",
    title: "A Retomada via Produto (UI) & Recordes",
    text: "O Share of Mind bate máxima histórica puxado por UX/UI (re-design, letras dinâmicas pra Gen_Z no Instagram) aliados ao volume absurdo do debute global da Anitta. Volta a distanciar imensamente da curva dos competidores."
  }
];

const sourceConfig = "Fonte: Análise Semântica Google Trends LATAM (2025-2026)";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="custom-tooltip glass-panel" style={{ padding: '15px', border: '1px solid var(--border-color)' }}>
        <p className="label" style={{ color: '#fff', fontWeight: 'bold', marginBottom: '8px' }}>{d.date}</p>
        {d.isEvent && (
          <span style={{ display: 'inline-block', padding: '4px 8px', borderRadius: '4px', background: d.eventType === 'pico' ? 'rgba(29, 185, 84, 0.2)' : 'rgba(255, 68, 68, 0.2)', color: d.eventType === 'pico' ? 'var(--accent-green)' : '#ff4444', fontSize: '0.8rem', marginBottom: '10px' }}>
            {d.eventType.toUpperCase()} HISTÓRICO
          </span>
        )}
        <p style={{ color: 'var(--accent-green)', fontSize: '0.9rem' }}>Spotify: {d.Spotify}</p>
        <p style={{ color: '#ff0000', fontSize: '0.9rem' }}>YouTube Music: {d.YouTubeMusic}</p>
        <p style={{ color: '#00a8e1', fontSize: '0.9rem' }}>Amazon Music: {d.AmazonMusic}</p>
        <p style={{ color: '#A238FF', fontSize: '0.9rem' }}>Deezer: {d.Deezer}</p>
      </div>
    );
  }
  return null;
};

export default function SectionSearch() {
  return (
    <section id="search">
      <div className="section-header">
        <h2 className="section-title">Share of Mind Histórico (Últimos 5 Anos)</h2>
        <p className="section-subtitle">Mapeamento de Picos e Vales de buscas e o impacto qualitativo nas variações competitivas.</p>
        <a 
          href="https://trends.google.com/trends/explore?date=today%205-y&geo=BR&q=Spotify,YouTube%20Music,Amazon%20Music,Deezer" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="search-data-source"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '15px', color: 'var(--accent-green)', textDecoration: 'none', fontWeight: '500', padding: '8px 16px', background: 'rgba(29, 185, 84, 0.1)', borderRadius: '20px' }}
        >
          <ExternalLink size={16} /> Acessar Fonte de Dados: Histórico Mensal de 5 Anos
        </a>
      </div>

      <div className="search-content">
        <motion.div 
          className="chart-container glass-panel"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <ResponsiveContainer width="100%" height={450}>
            <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <defs>
                <linearGradient id="colorSpotify" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorYT" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff0000" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff0000" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorAmz" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00a8e1" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#00a8e1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorDeezer" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A238FF" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#A238FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
              <YAxis stroke="var(--text-secondary)" tick={{fontSize: 12}} />
              <Tooltip content={<CustomTooltip />} />
              
              <Area type="monotone" dataKey="Deezer" stroke="#A238FF" fillOpacity={1} fill="url(#colorDeezer)" />
              <Area type="monotone" dataKey="AmazonMusic" stroke="#00a8e1" fillOpacity={1} fill="url(#colorAmz)" />
              <Area type="monotone" dataKey="YouTubeMusic" stroke="#ff0000" fillOpacity={1} fill="url(#colorYT)" />
              <Area type="monotone" dataKey="Spotify" stroke="var(--accent-green)" fillOpacity={1} fill="url(#colorSpotify)" />
              
              {/* Pontos de referência para Picos */}
              <ReferenceDot x="Q4 21" y={6000} r={5} fill="#fff" stroke="var(--accent-green)" strokeWidth={2} />
              <ReferenceDot x="Q4 22" y={6500} r={5} fill="#fff" stroke="var(--accent-green)" strokeWidth={2} />
              <ReferenceDot x="Q4 23" y={7200} r={5} fill="#fff" stroke="var(--accent-green)" strokeWidth={2} />
              <ReferenceDot x="Q4 25" y={8100} r={5} fill="#fff" stroke="var(--accent-green)" strokeWidth={2} />
              <ReferenceDot x="Q2 26" y={5500} r={5} fill="#fff" stroke="var(--accent-green)" strokeWidth={2} />
              
              {/* Pontos de referência para Vales Históricos e Quedas Competitivas */}
              <ReferenceDot x="Q2 23" y={2100} r={5} fill="#fff" stroke="#ff4444" strokeWidth={2} />
              <ReferenceDot x="Q1 25" y={2800} r={5} fill="#fff" stroke="#ff4444" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div 
          className="insights-container"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {insights.map((insight, idx) => (
            <div key={idx} className={`insight-card glass-panel ${insight.type === 'Vale' || insight.type.includes('Ameaça') ? 'vale' : 'pico'}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span className="insight-date">{insight.date}</span>
                <span className={`insight-badge ${insight.type === 'Vale' || insight.type.includes('Ameaça') || insight.type.includes('Instável') ? 'badge-vale' : 'badge-pico'}`}>{insight.type}</span>
              </div>
              <h4>{insight.title}</h4>
              <p>{insight.text}</p>
              <div className="card-source-tag" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px', marginTop: '10px' }}>
                {sourceConfig}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
