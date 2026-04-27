import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { DollarSign, TrendingDown, TrendingUp, ShieldCheck } from 'lucide-react';
import './SectionPnL.css';

const pnlData = [
  { term: '2023', revenue: 13.2, cost: 9.8, margin: 3.4 },
  { term: '2024', revenue: 15.1, cost: 10.9, margin: 4.2 },
  { term: '2025 (P)', revenue: 17.5, cost: 12.1, margin: 5.4 },
  { term: '2026 (P)', revenue: 20.8, cost: 13.5, margin: 7.3 }, // Projection assumes Supremium/Ticketing success
];

export default function SectionPnL() {
  return (
    <section id="pnl" className="pnl-section">
      <div className="section-header" style={{ marginBottom: '3rem' }}>
        <h2 className="section-title">Análise de P&L (Profit and Loss - Lucros e Perdas): Direcionadores de Rentabilidade</h2>
        <p className="section-subtitle">Sintetizado a partir das estratégias de monetização Pós-Premium e Licenciamentos LATAM (América Latina).</p>
        <div className="report-source-badge" style={{ display: 'inline-block', marginTop: '10px' }}>
          Baseado na Extração NotebookLM / Business OPs (2024-2026)
        </div>
      </div>

      <div className="pnl-grid">
        <motion.div className="pnl-card glass-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="pnl-card-header">
            <DollarSign color="#1DB954" size={24} />
            <span className="pnl-card-title">ARPU (Average Revenue Per User - Receita Média por Usuário) Premium / Supremium</span>
          </div>
          <p className="pnl-card-desc">Expansão de margem apostando as fichas no cruzamento demográfico e no tier Hi-Fi voltado a 'Audiófilos'. O novo plano isola a guerra de preços base e cria uma avenida de faturamento premium resiliente.</p>
          <span className="pnl-value" style={{ color: '#1DB954' }}>+12% Projeção ARPU (Average Revenue Per User - Receita Média por Usuário)</span>
        </motion.div>

        <motion.div className="pnl-card glass-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <div className="pnl-card-header">
            <TrendingUp color="#509BF5" size={24} />
            <span className="pnl-card-title">Receita Ad-Supported (SPAN - Spotify Audience Network)</span>
          </div>
          <p className="pnl-card-desc">Forte oportunidade de conversão no tráfego 'Freemium' brasileiro. A implementação da SPAN (Spotify Audience Network) global e local eleva o CPM (Cost Per Mille - Custo por Mil Impressões), monetizando passivamente usuários resistentes à assinatura.</p>
          <span className="pnl-value" style={{ color: '#509BF5' }}>Alta do CPM (Cost Per Mille - Custo por Mil Impressões)</span>
        </motion.div>

        <motion.div className="pnl-card glass-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <div className="pnl-card-header">
            <TrendingDown color="#FF4444" size={24} />
            <span className="pnl-card-title">Custo de Licenciamento Estrutural</span>
          </div>
          <p className="pnl-card-desc">O arranjo fragmentado das entidades coletoras locais consome parte massiva da margem bruta. A mitigação se dará pelo shift de receita para formatos menos predatórios ao P&L (Profit and Loss - Lucros e Perdas), como Podcasts & Audiobooks.</p>
          <span className="pnl-value" style={{ color: '#FF4444' }}>~70% COGS (Cost of Goods Sold - Custo dos Produtos Vendidos)</span>
        </motion.div>

        <motion.div className="pnl-card glass-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <div className="pnl-card-header">
            <ShieldCheck color="#FFC864" size={24} />
            <span className="pnl-card-title">Expansão B2B (Business to Business) & Telcos</span>
          </div>
          <p className="pnl-card-desc">Parcerias estruturais (Vivo / TecToy) agem como barreira contra o avanço de Deezer e Amazon. Custos de aquisição, ou CAC (Customer Acquisition Cost), são alocados aos parceiros, garantindo MAUs (Monthly Active Users - Usuários Ativos Mensais) vitalícios a zero atrito.</p>
          <span className="pnl-value" style={{ color: '#FFC864' }}>CAC (Custo de Aquisição de Clientes) / LTV (Lifetime Value - Valor do Cliente) Otimizado</span>
        </motion.div>
      </div>

      <motion.div 
        className="glass-panel"
        style={{ padding: '2rem', borderRadius: '16px', height: '400px' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <h3 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.2rem', textAlign: 'center' }}>Projeção de Unidade de Economia LATAM (América Latina) / BR (Brasil) (Bilhões $)</h3>
        <ResponsiveContainer width="100%" height="90%">
          <ComposedChart data={pnlData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#282828" vertical={false} />
            <XAxis dataKey="term" stroke="#b3b3b3" />
            <YAxis stroke="#b3b3b3" />
            <Tooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#282828', color: '#fff' }} />
            <Legend />
            <Bar dataKey="revenue" name="Receita Bruta" fill="#1DB954" radius={[4, 4, 0, 0]} />
            <Bar dataKey="cost" name="Custo de Direitos (Licenciamento)" fill="#FF4444" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="margin" name="Markup/Margem Efetiva" stroke="#509BF5" strokeWidth={3} dot={{ r: 5 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div 
        className="glass-panel"
        style={{ marginTop: '2rem', padding: '2rem', borderRadius: '16px', overflowX: 'auto' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <h3 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.2rem', textAlign: 'center' }}>
          Evolução Histórica Global (2021 - 2025)
        </h3>
        <table className="pnl-history-table">
          <thead>
            <tr>
              <th>Métrica</th>
              <th>2021</th>
              <th>2022</th>
              <th>2023</th>
              <th>2024</th>
              <th>2025</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>MAUs (Monthly Active Users - Usuários Ativos Mensais)</strong></td>
              <td>406 milhões</td>
              <td>489 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+20%)</span></td>
              <td>602 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+23%)</span></td>
              <td>675 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+12%)</span></td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>751 milhões</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+11%)</span></td>
            </tr>
            <tr>
              <td><strong>Assinantes Premium</strong></td>
              <td>180 milhões</td>
              <td>205 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+14%)</span></td>
              <td>236 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+15%)</span></td>
              <td>263 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+11%)</span></td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>290 milhões</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+10%)</span></td>
            </tr>
            <tr>
              <td><strong>Receita Total</strong></td>
              <td>€ 9.668 milhões</td>
              <td>€ 11.727 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+21%)</span></td>
              <td>€ 13.247 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+13%)</span></td>
              <td>€ 15.673 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+18%)</span></td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>€ 17.186 milhões</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+10%)</span></td>
            </tr>
            <tr>
              <td><strong>Lucro Operacional (Operating Income)</strong></td>
              <td>€ 94 milhões</td>
              <td style={{color: '#FF4444'}}>€ (659) milhões <span style={{fontSize: '0.8rem', color: '#FF4444', marginLeft: '4px'}}>(Queda)</span></td>
              <td style={{color: '#FF4444'}}>€ (446) milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+32% Recup.)</span></td>
              <td>€ 1.365 milhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(Virada)</span></td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>€ 2.198 milhões</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+61%)</span></td>
            </tr>
            <tr>
              <td><strong>Margem Bruta (Gross Margin)</strong></td>
              <td>26,8%</td>
              <td>25,0% <span style={{fontSize: '0.8rem', color: '#FF4444', marginLeft: '4px'}}>(-1.8 p.p.)</span></td>
              <td>25,6% <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+0.6 p.p.)</span></td>
              <td>30,1% <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+4.5 p.p.)</span></td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>32,0%</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+1.9 p.p.)</span></td>
            </tr>
            <tr>
              <td><strong>Free Cash Flow</strong></td>
              <td>N/D</td>
              <td>N/D</td>
              <td>N/D</td>
              <td>€ 2,3 bilhões</td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>€ 2,9 bilhões</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+26%)</span></td>
            </tr>
            <tr>
              <td><strong>Royalties Pagos à Indústria</strong></td>
              <td>N/D</td>
              <td>N/D</td>
              <td>&gt; $ 9 bilhões</td>
              <td>$ 10 bilhões <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+11%)</span></td>
              <td><span style={{color: '#1DB954', fontWeight: 'bold'}}>&gt; $ 11 bilhões</span> <span style={{fontSize: '0.8rem', color: '#1DB954', marginLeft: '4px'}}>(+10%)</span></td>
            </tr>
          </tbody>
        </table>
      </motion.div>

      <motion.div 
        className="pnl-conclusions glass-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{ marginTop: '2rem', padding: '2rem', background: 'rgba(0, 0, 0, 0.4)' }}
      >
        <h3 style={{ color: '#fff', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
          Síntese Executiva: A Grande Virada Financeira (2024-2025)
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(29, 185, 84, 0.05)', borderRadius: '8px', border: '1px solid rgba(29, 185, 84, 0.2)' }}>
            <strong style={{ color: '#1DB954', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              Do "Crescimento a Qualquer Custo" à Lucratividade
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Entre 2022 e 2023, o Spotify acumulou perdas operacionais expressivas (mais de <strong>€ 1.1 bilhão</strong> de prejuízo) devido aos pesados investimentos para dominar o mercado de Podcasts e expandir a base global. Contudo, 2024 e 2025 marcam a colheita dessa expansão: o volume colossal de assinantes permitiu alavancar a receita para mais de <strong>€ 17 bilhões</strong>, transformando o prejuízo em um impressionante <strong>lucro recorde de € 2.19 bilhões</strong> em 2025.
            </p>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(80, 155, 245, 0.05)', borderRadius: '8px', border: '1px solid rgba(80, 155, 245, 0.2)' }}>
            <strong style={{ color: '#509BF5', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              A Quebra da "Maldição" da Margem Bruta
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Historicamente preso na margem bruta de 25-26% (devido ao repasse de ~70% da receita para as gravadoras), o Spotify provou que seu modelo <em>Two-Sided Marketplace</em> funciona. Ao diversificar o ecossistema com Audiobooks, rentabilizar vídeos e escalar a plataforma de anúncios, a SPAN (Spotify Audience Network), a empresa quebrou o teto de vidro e atingiu <strong>32% de Margem Bruta</strong>, provando aos investidores que a plataforma de áudio não é apenas uma distribuidora de música refém de gravadoras.
            </p>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(255, 200, 100, 0.05)', borderRadius: '8px', border: '1px solid rgba(255, 200, 100, 0.2)' }}>
            <strong style={{ color: '#FFC864', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
              Máquina de Geração de Caixa
            </strong>
            <p style={{ color: '#b3b3b3', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Com a geração de <strong>€ 2,9 bilhões em Free Cash Flow (Fluxo de Caixa Livre)</strong> apenas no ano de 2025, o Spotify alcançou total independência financeira. Esse imenso "poder de fogo" líquido o distancia irreversivelmente de rivais puramente locais (como Deezer), garantindo capital farto não só para P&D (Pesquisa e Desenvolvimento) como Inteligência Artificial, DJ, ferramentas para criadores, mas para continuar liderando a aquisição de conteúdo exclusivo no mercado sem depender de dívida.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="card-source-tag" style={{ marginTop: '2rem', textAlign: 'right' }}>
        Fonte: Análise Modelo NotebookLM (https://notebooklm.google.com/notebook/44dbf455-b2b7-4c50-8fff-f86dea0cc8b1) / Business OPs
      </div>
    </section>
  );
}
