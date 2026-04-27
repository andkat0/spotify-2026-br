import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Users, PieChart, Play, Mic2, Globe2, Sparkles, ExternalLink } from 'lucide-react';
import './SectionReport.css';

const sourceLink = "https://notebooklm.google.com/notebook/44dbf455-b2b7-4c50-8fff-f86dea0cc8b1";

const bigNumbers = [
  {
    value: "48%",
    label: "Market Share de Streaming BR",
    trend: "+ Top 3 Global de MAUs",
    icon: <PieChart size={28} strokeWidth={1.5} />,
    source: "Consolidado LATAM NotebookLM (2017)",
    link: sourceLink
  },
  {
    value: "60 Dias",
    label: "Conversão: Trial Estendido",
    trend: "+ Suavização Sazonal LATAM",
    icon: <Play size={28} strokeWidth={1.5} />,
    source: "Doc. Tática de Aquisição B2C (2025)",
    link: sourceLink
  },
  {
    value: "1.000+",
    label: "Podcasters (Evento Presencial SP)",
    trend: "+ Hub de Economia Criadora",
    icon: <Mic2 size={28} strokeWidth={1.5} />,
    source: "Reporte de Operações SP (2023)",
    link: sourceLink
  },
  {
    value: "100M",
    label: "Usuários com Lyrics no Lançamento",
    trend: "+ Inovação Global via LATAM/Ásia",
    icon: <Sparkles size={28} strokeWidth={1.5} />,
    source: "Extração de Inovação Global (2025)",
    link: sourceLink
  }
];

export default function SectionReport() {
  return (
    <section id="report">
      <div className="section-header">
        <h2 className="section-title">Análise de Operações e Desempenho Local (RI)</h2>
        <p className="section-subtitle">Extrato processado a partir das fontes operacionais comparando o Brasil com blocos LATAM.</p>
        <div className="report-source-badge">
          Fonte Base: Extração NotebookLM / Estratégia Spotify Brasil e LATAM
        </div>
      </div>

      <motion.div 
        className="report-container glass-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="report-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <FileText size={32} color="var(--accent-green)" />
            <div>
              <h3>Sumário Executivo Integrado</h3>
              <span className="report-date">O Brasil como Pilar Fundamental de Crescimento na América Latina</span>
            </div>
          </div>
          <button className="download-btn">
            <Download size={18} /> Baixar Relatório Integrado
          </button>
        </div>

        <div className="report-body">
          {/* Big Numbers Grid - Agora 100% Quantitativos e Premium */}
          <div className="big-numbers-grid">
            {bigNumbers.map((stat, idx) => (
              <motion.div 
                key={idx} 
                className="bignum-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              >
                <div className="bignum-glow-bg"></div>
                <div className="bignum-header">
                  <div className="bignum-icon-wrapper">{stat.icon}</div>
                  <span className="bignum-pill">{stat.trend}</span>
                </div>
                <div className="bignum-content">
                  <div className="bignum-value">{stat.value}</div>
                  <div className="bignum-label">{stat.label}</div>
                  <a href={stat.link} target="_blank" rel="noopener noreferrer" className="bignum-source">
                    REFERÊNCIA: {stat.source} <ExternalLink size={12} style={{marginLeft: '4px'}} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Detailed Analysis based on NotebookLM Output */}
          <div className="report-detail-layout">
            <div className="detail-card">
              <h4>
                <TrendingUpIcon /> Domínio de Mercado e Assinaturas
              </h4>
              <p>
                O Brasil tem sido historicamente um dos <strong>três maiores mercados do Spotify globalmente</strong> em Usuários Ativos Mensais (MAUs), capturando <strong>48% da participação</strong> local em 2017.
              </p>
              <p>
                A América Latina construiu esse império ancorando sua tática no <strong>Plano Familiar (Family Plan)</strong> e no <strong>Plano Duo</strong>. Para forçar a conversão de *trials*, o país ancorou o modelo agressivo de testes estendidos de <strong>60 dias</strong>.
              </p>
              <div className="card-source-tag">Fonte: Consolidado LATAM NotebookLM (2017-2024)</div>
            </div>

            <div className="detail-card">
              <h4>
                <Mic2 size={20} style={{ marginRight: '8px', verticalAlign: 'middle', color: 'var(--accent-green)' }} /> Adaptação Transcultural de Conteúdo
              </h4>
              <p>
                O Spotify aplica uma <em>tática de adaptação (polinização cruzada)</em> impecável. O *Caso 63* (Chile) virou <strong>Paciente 63</strong> no Brasil e <em>Virus 2062</em> na Índia. Os podcasts diários como <em>Café da Manhã</em> e <em>Mano a Mano</em> retêm organicamente.
              </p>
              <p>
                No hub criativo, o primeiro "Spotify for Podcasters" colocou mais de 1.000 profissionais sob o mesmo teto em SP, tracionando o investimento pesado em conteúdo localizado.
              </p>
              <div className="card-source-tag">Fonte: Reporte de Operações - Podcast SP (2019-2023)</div>
            </div>

            <div className="detail-card">
              <h4>
                <Globe2 size={20} style={{ marginRight: '8px', verticalAlign: 'middle', color: 'var(--accent-green)' }} /> Desafios: Licenciamento e SPAN
              </h4>
              <ul className="custom-bullets">
                <li><strong>Licenciamento Estrutural:</strong> O mercado LATAM vive o distanciamento de licenças coletivas por sociedades autorais, o que torna a cadeia de áudio mais complexa que nos EUA.</li>
                <li><strong>Monetização Pós-Premium:</strong> A base *Ad-Supported* (Freemium) brasileira sofre gap histórico de conversão. A marca contra-ataca introduzindo agressivamente a <strong>Spotify Audience Network (SPAN)</strong> para captar receita de agências.</li>
              </ul>
              <div className="card-source-tag">Fonte: Relatório Financeiro Q3 LATAM (2025)</div>
            </div>

            <div className="detail-card">
              <h4>
                <Users size={20} style={{ marginRight: '8px', verticalAlign: 'middle', color: 'var(--accent-green)' }} /> Parcerias Visando Ubiquidade
              </h4>
              <p>
                <strong>Telco & Ofertas OEM:</strong> A ubiquidade no Brasil depende de amarrações com a cadeia de suprimentos: renovações estratégicas com a <strong>Vivo</strong> e pré-instalação de fábrica em aparelhos da <strong>TecToy</strong>.
              </p>
              <p>
                <strong>Geração Z e IoT:</strong> Presença cravada organicamente no modelo gratuito via <strong>Amazon Alexa</strong>, e no modelo de conversão Premium cruzada via <strong>Xbox Game Pass Ultimate</strong>.
              </p>
              <div className="card-source-tag">Fonte: Execução MKT e Parcerias (2024-2025)</div>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}

// Inline Icon to keep imports clean
function TrendingUpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );
}
