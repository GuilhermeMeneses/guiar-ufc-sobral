import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Package,
  Phone,
  Signpost,
  Store,
  Trees,
  XCircle,
} from 'lucide-react';

const AERIAL_HAZARDS = [
  { icon: Trees, label: 'Galhos de árvores baixos' },
  { icon: Signpost, label: 'Placas de sinalização' },
  { icon: Phone, label: 'Orelhões e totens suspensos' },
  { icon: Store, label: 'Toldos comerciais baixos' },
  { icon: Package, label: 'Caçambas e andaimes' },
];

export default function ProblemSection() {
  return (
    <section id="problema" className="section section-ice">
      <div className="container">
        <div className="problem-header-grid">
          <div className="reveal-up">
            <div className="section-eyebrow">01 • O Problema Resolvido</div>
            <h2 className="section-title">
              A bengala tradicional protege o solo, mas deixa a parte superior exposta.
            </h2>
          </div>
          <p className="reveal-up section-lead">
            Enquanto o toque mecânico no pavimento garante leitura precisa de degraus e meios-fios,
            obstáculos suspensos permanecem invisíveis até o momento do impacto.
          </p>
        </div>

        {/* Numeric Cards */}
        <div className="stat-showcase-grid">
          <article className="reveal-up stat-card stat-card-featured">
            <div>
              <div className="stat-number">6,5 milhões+</div>
              <h3 className="stat-title">Pessoas com deficiência visual no Brasil</h3>
            </div>
            <p className="stat-desc">
              Contingente populacional que depende diariamente da bengala tradicional para
              locomoção autônoma em calçadas e espaços públicos urbanos.
            </p>
          </article>

          <article className="reveal-up stat-card">
            <div>
              <div className="stat-number stat-number-dark">0m – 0,8m</div>
              <h3 className="stat-title">Alcance exclusivo no solo</h3>
            </div>
            <p className="stat-desc">
              A varredura mecânica convencional limita-se ao plano do piso, sem leitura vertical de
              riscos na altura do tronco e da cabeça.
            </p>
          </article>

          <article className="reveal-up stat-card">
            <div>
              <div className="stat-number stat-number-dark">0 ms</div>
              <h3 className="stat-title">Dependência de rede ou celular</h3>
            </div>
            <p className="stat-desc">
              Arquitetura embarcada 100% offline: autonomia real sem pareamento Bluetooth, bateria de
              smartphone ou conexão com internet.
            </p>
          </article>
        </div>

        {/* Critical Blind Spot Panel */}
        <div className="reveal-up blindspot-panel">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: '#0284C7',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              <AlertTriangle size={16} />
              <span>Ponto Cego Crítico (Acima da Cintura)</span>
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.55rem',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#0F172A',
                marginBottom: 14,
              }}
            >
              Obstáculos aéreos que a bengala comum não detecta
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.65 }}>
              Objetos projetados acima da linha de 0,8 m do solo passam diretamente por cima da
              ponteira da bengala. São colisões frequentes na região do tórax, ombros e rosto.
            </p>
          </div>

          <div className="hazard-chips">
            {AERIAL_HAZARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="hazard-chip">
                  <span className="hazard-icon-box" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct Visual Comparison */}
        <div id="diferenciais" style={{ paddingTop: 24 }}>
          <div className="reveal-up" style={{ marginBottom: 28 }}>
            <div className="section-eyebrow">Comparativo Direto de Acesso e Ergonomia</div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                color: '#0F172A',
              }}
            >
              Por que o GuiAR preserva a bengala do usuário
            </h3>
          </div>

          <div className="comparison-grid">
            <article className="reveal-up compare-card">
              <span className="compare-badge compare-badge-muted">Soluções Importadas</span>
              <div className="compare-price" style={{ color: '#334155' }}>
                R$ 1.689+ <span style={{ fontSize: '0.95rem', fontWeight: 500, color: '#64748B' }}>com impostos</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Bengalas eletrônicas proprietárias vendidas como produto fechado de alto custo.
              </p>

              <ul className="compare-list">
                <li>
                  <XCircle size={19} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Custo proibitivo:</strong> barreira financeira severa devido à importação,
                    câmbio e tributação.
                  </span>
                </li>
                <li>
                  <XCircle size={19} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Abandono da bengala atual:</strong> obriga o usuário a trocar sua bengala
                    já adaptada ao seu peso, altura e empunhadura.
                  </span>
                </li>
                <li>
                  <XCircle size={19} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Manutenção fechada:</strong> dependência de assistência externa ou peças
                    importadas em caso de impacto.
                  </span>
                </li>
              </ul>
            </article>

            <article className="reveal-up compare-card compare-card-guiar">
              <span className="compare-badge compare-badge-blue">Solução GuiAR • UFC Sobral</span>
              <div className="compare-price" style={{ color: '#2563EB' }}>
                Módulo Universal{' '}
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0284C7' }}>
                  Baixo Custo
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Acoplável em segundos ao primeiro gomo de qualquer bengala tradicional dobrável ou rígida.
              </p>

              <ul className="compare-list">
                <li>
                  <CheckCircle2 size={19} color="#0284C7" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Preserva a bengala do usuário:</strong> mantém exatamente a resposta tátil
                    de solo, o peso equilibrado e o hábito motor conquistado.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={19} color="#0284C7" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Engenharia nacional acessível:</strong> componentes padronizados (ESP32-C3,
                    LiDAR ToF) e manufatura aditiva em ASA + TPU 95A.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={19} color="#0284C7" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Autonomia e acessibilidade real:</strong> 100% offline, recarga USB-C e
                    identificação tátil em Braille na tampa superior.
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
