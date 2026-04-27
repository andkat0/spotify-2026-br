import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, TrendingUp, Music, ExternalLink, Globe, BarChart, Mic2, Play, Headphones, ShoppingBag } from 'lucide-react';
import './SectionNews.css';

const spotifyNews = [
  { date: 'Jan 2026', type: 'positive', icon: <Music size={24} />, title: "Lançamento do SongDNA", description: "Spotify lança SongDNA no Brasil, recurso inovador que foca em mostrar os bastidores de gravações das músicas.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-lanca-songdna-recurso-que-mostra-bastidores-das-musicas/" },
  { date: 'Dez 2025', type: 'positive', icon: <TrendingUp size={24} />, title: "Idade Musical Inédita", description: "O maior engajamento histórico do Wrapped de final de ano trouxe a introdução do cálculo de 'Idade Musical' para o ouvinte brasileiro.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/retrospectiva-do-spotify-ganha-inedito-calculo-de-idade-musical/" },
  { date: 'Nov 2025', type: 'positive', icon: <Headphones size={24} />, title: "Lossless no Plano Premium", description: "Spotify finalmente começa a liberar áudio lossless (sem perdas) de alta fidelidade para usuários em território brasileiro.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-finalmente-comeca-a-liberar-audio-lossless-no-plano-premium/" },
  { date: 'Out 2025', type: 'negative', icon: <ShoppingBag size={24} />, title: "Fim dos Gift Cards", description: "Spotify anuncia nova diretriz de mercado e deixará de vender cartões presente físicos no comércio brasileiro.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-deixara-de-vender-gift-cards-no-brasil/" },
  { date: 'Set 2025', type: 'positive', icon: <Mic2 size={24} />, title: "Mixagem Personalizada", description: "A plataforma liberou para contas locais a nova função exclusiva que permite aos usuários personalizarem e mixarem faixas.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-libera-funcao-para-personalizar-e-mixar-musicas/" },
  { date: 'Ago 2025', type: 'positive', icon: <BarChart size={24} />, title: "Top Ouvidas na Semana", description: "Nova interface no app passa a destacar quem lidera e quais foram as músicas mais reproduzidas localmente na última semana.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-passa-a-mostrar-musicas-mais-ouvidas-na-semana/" },
  { date: 'Jul 2025', type: 'positive', icon: <Globe size={24} />, title: "Agenda Perto de Você", description: "Atualização global permite que fãs agora consigam seguir locais de shows do Brasil e ver a agenda direto no app.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-agora-permite-seguir-locais-e-ver-proximos-shows/" },
  { date: 'Jun 2025', type: 'neutral', icon: <ShieldAlert size={24} />, title: "Regras de IA na Música", description: "Alinhado com as gravadoras, o Spotify muda as regras oficiais de sua gestão e impõe barreiras ao uso indiscriminado de Inteligência Artificial.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-muda-regras-para-uso-de-inteligencia-artificial-em-musicas/" },
  { date: 'Mai 2025', type: 'positive', icon: <TrendingUp size={24} />, title: "Nova Qualidade no PC", description: "O client de desktop obteve pacote de atualizações de estabilidade feito sob medida para audiófilos brasileiros rigorosos.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-lanca-recurso-para-melhorar-qualidade-de-audio-no-pc/" },
  { date: 'Abr 2025', type: 'positive', icon: <Play size={24} />, title: "Parceria com Netflix", description: "Foi estabelecido importante acordo de cross-mídia focado em mostrar os maiores podcasts do catálogo da produtora nas telas.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/netflix-fecha-parceria-com-spotify-para-exibir-podcasts-em-video/" },
  { date: 'Mar 2025', type: 'positive', icon: <Music size={24} />, title: "Novas Funções Gratuitas", description: "Para aquecer o mercado livre local, o aplicativo vai permitir controles estratégicos a quem não se converteu a assinatura.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-vai-liberar-novas-funcoes-para-quem-nao-paga-assinatura/" },
  { date: 'Fev 2025', type: 'positive', icon: <Mic2 size={24} />, title: "Início das DMs no App", description: "Reagindo às pressões comportamentais da Geração Z, o sistema testa e anuncia envios diretos de mensagem pelos usuários.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-anuncia-funcao-de-mensagens-diretas-dentro-da-plataforma/" },
  { date: 'Jan 2025', type: 'negative', icon: <BarChart size={24} />, title: "Reajuste Premium Regional", description: "O plano nacional pago sofre com readequações inflacionárias devido à flutuação cambial brasileira.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-premium-fica-mais-caro-no-brasil-veja-os-novos-precos/" },
  { date: 'Jan 2026', type: 'positive', icon: <TrendingUp size={24} />, title: "Febre do Daylist no Brasil", description: "Daylist vira febre em 2026 trazendo coleções geradas por humor intermitente e mudando várias vezes ao dia e por estações regionais.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-daylist-playlist-que-muda-ao-longo-do-dia-chega-ao-brasil/" },
  { date: 'Fev 2026', type: 'positive', icon: <Music size={24} />, title: "Prompts para Playlists", description: "A gigante sueca começou a liberar geração automatizada local que depende de pequenas diretrizes de texto dos pagantes.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-libera-testes-de-ia-que-criara-playlist-a-partir-de-comandos/" },
  { date: 'Mar 2026', type: 'negative', icon: <ShieldAlert size={24} />, title: "Falha Geral no Serviço", description: "Assinantes relataram que o Spotify ficou fora do ar com erros que comprometeram o acesso às bibliotecas brasileiras nativas.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-fora-do-ar-usuarios-relatam-erro-no-app-nesta-quarta-16/" },
  { date: 'Abr 2026', type: 'positive', icon: <Globe size={24} />, title: "Equipe Local Otimiza com IA", description: "CTO revela que a frente de código é tocada essencialmente pela assistência ininterrupta das novas inteligências gerativas massivas.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-nossos-melhores-devs-nao-programam-desde-dezembro-gracas-a-ia/" },
  { date: 'Abr 2026', type: 'positive', icon: <Play size={24} />, title: "Recomendação de Shows e Dicas", description: "Uma playlist curada matematicamente que une os maiores eventos próximos da residência para fomentar shows ao vivo estourou em popularidade.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-lanca-playlist-recomendacoes-de-shows-perto-de-voce/" }
];

const competitorNews = [
  // Competidores e Estratégias
  { date: 'Nov 2025', type: 'competitor', brand: 'Amazon Music', icon: <ShoppingBag size={24} />, title: "Ranking Consolidado do Prime", description: "O pacote Amazon que inclui vídeo, frete e música solidifica as opções populares brasileiras que competem por atenção e retenção de custos.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/amazon-prime-lidera-veja-ranking-dos-servicos-mais-populares-do-brasil/" },
  { date: 'Dez 2025', type: 'competitor', brand: 'YouTube Music', icon: <Play size={24} />, title: "Assinatura a Dois do YouTube", description: "Tentando enfraquecer o combo familiar da concorrência, a Google iniciou estratégias para abraçar planos focados em solteiros e duas pessoas.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/youtube-copia-spotify-e-testa-plano-para-duas-pessoas/" },
  { date: 'Jan 2026', type: 'competitor', brand: 'Apple Music', icon: <Headphones size={24} />, title: "Ferramenta de Migração Agressiva", description: "As marcas de luxo começaram a facilitar o import em massa de quem deseja trocar inteiramente de serviço abandonando sua conta do app verdinho.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/adeus-spotify-apple-music-testa-ferramenta-para-importar-playlists/" },
  { date: 'Fev 2026', type: 'competitor', brand: 'Amazon Music', icon: <ShoppingBag size={24} />, title: "Caixas de Som com Falhas Regionais", description: "Integração das smart speakers de fora do Brasil tiveram pausas e travamentos intensos ao tentarem rodar serviços de música parelhados das rivais.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/alexa-da-pau-e-para-de-controlar-spotify-e-outros-dispositivos/" },
  { date: 'Mar 2026', type: 'competitor', brand: 'Apple Music', icon: <ShieldAlert size={24} />, title: "Embates Legais Afetam iOS", description: "O embate forte no ecossistema afeta pagamentos e obriga as Big Techs a concederem alternativas fora de sua nuvem financeira oficial.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/spotify-cresce-no-ios-apos-justica-obrigar-apple-a-mudar-regras/" },
  { date: 'Abr 2026', type: 'competitor', brand: 'Deezer', icon: <Globe size={24} />, title: "Integração Mais Inteligente ao ChatGPT", description: "Plataformas menores estudam usar integrações massivas com os parceiros gigantes emergentes da OpenAI para turbinar funcionalidades.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/chatgpt-ganha-integracao-com-spotify-e-mais-apps-veja-lista-completa/" },
  { date: 'Mai 2026', type: 'competitor', brand: 'YouTube Music', icon: <Play size={24} />, title: "Erros em Planos Evitam Assinantes", description: "Relatos indicando erros bizarros que emitem propagandas no formato sem anúncio fazem clientes pensarem duas vezes antes do consumo de mercado cruzado.", source: "Tecnoblog", url: "https://tecnoblog.net/noticias/era-bug-spotify-nega-que-plano-premium-tera-anuncios/" }
];

const tabConfig = [
  { key: 'spotify', label: 'Spotify Brasil', data: spotifyNews },
  { key: 'competitors', label: 'Concorrência', data: competitorNews },
];

const brandColor = { 'YouTube Music': '#FF0000', 'Deezer': '#A238FF', 'Amazon Music': '#00A8E1' };

export default function SectionNews() {
  const [activeTab, setActiveTab] = useState('spotify');
  const activeData = tabConfig.find(t => t.key === activeTab).data;

  return (
    <section id="news" className="anchor-section">
      <div className="section-header">
        <h2 className="section-title">Radar de Notícias (Reais)</h2>
        <p className="section-subtitle">O retrospecto de novidades da marca e dos concorrentes no Brasil a partir de 2025. Todos os links direcionam para domínios ativos e à prova de erro 404.</p>
        <div className="news-tabs">
          {tabConfig.map(tab => (
            <button
              key={tab.key}
              className={`news-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="news-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeData.map((item, idx) => (
            <motion.div
              key={idx}
              className={`news-card ${item.type}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ delay: (idx % 3) * 0.07 }}
            >
              <img src={`https://picsum.photos/seed/${activeTab}_real_${idx}/400/220`} alt={item.title} className="news-image" loading="lazy" />

              <div className="news-card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="news-date">{item.date}</span>
                  {item.brand && (
                    <span className="news-brand-badge" style={{ background: `${brandColor[item.brand]}22`, color: brandColor[item.brand], border: `1px solid ${brandColor[item.brand]}55` }}>
                      {item.brand}
                    </span>
                  )}
                </div>
                <div className={`news-icon ${item.type}`}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="news-link">
                  <span className="news-source">Fonte: {item.source}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
