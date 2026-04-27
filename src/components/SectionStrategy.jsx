import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Rocket } from 'lucide-react';
import './SectionStrategy.css';

const strategies = [
  {
    term: "Curto Prazo (Q2-Q3 2026)",
    icon: <Zap size={28} />,
    title: "Retenção Premium & Blindagem contra YTM",
    points: [
      "Aproveitar o cruzamento demográfico da base 'Anitta' para reequilibrar nossa retenção de assinantes do sexo feminino.",
      "Acelerar o rollout do Spotify Supremium/Hi-Fi para barrar o vazamento de 'Audiófilos' para o YouTube Music.",
      "Reduzir o atrito freemium e elevar o valor percebido de assinaturas focadas no público de 25-34 anos."
    ],
    color: "var(--accent-green)"
  },
  {
    term: "Longo Prazo (2027+)",
    icon: <Rocket size={28} />,
    title: "Dominância de Nicho & Live Events",
    points: [
      "Monetizar a liderança esmagadora nos nichos de Indie Rock e Música Eletrônica (índices 2.6+).",
      "Expansão contínua para captura de receita via Ticketing (Live Nation) nativo para superfãs desses gêneros.",
      "Transformar o algoritmo de Discovery no principal diferencial estratégico contra bundles competitivos (ex: Amazon)."
    ],
    color: "#fff"
  }
];

export default function SectionStrategy() {
  return (
    <section id="strategy">
      <div className="section-header">
        <h2 className="section-title">Estratégia & Direcionais</h2>
        <p className="section-subtitle">O caminho adiante para manter o Spotify Brasil na liderança de streaming de áudio.</p>
      </div>

      <div className="strategy-cards">
        {strategies.map((strat, idx) => (
          <motion.div 
            key={idx}
            className="strat-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            style={{ borderTop: `4px solid ${strat.color}` }}
          >
            <div className="strat-header">
              <div className="strat-icon" style={{ color: strat.color }}>
                {strat.icon}
              </div>
              <div>
                <span className="strat-term">{strat.term}</span>
                <h3 className="strat-title">{strat.title}</h3>
              </div>
            </div>
            
            <ul className="strat-points">
              {strat.points.map((point, pIdx) => (
                <li key={pIdx}>
                  <Target size={16} color={strat.color} style={{ minWidth: '16px', marginTop: '4px' }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="card-source-tag" style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
              Fonte: Roadmap Business Lead BR (Projeção 2026-2027)
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
