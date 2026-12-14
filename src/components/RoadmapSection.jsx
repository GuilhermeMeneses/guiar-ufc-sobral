import React from 'react';
import { Check, Layers, Users } from 'lucide-react';

const STAGES = [
  {
    code: '01',
    status: 'Concluído',
    stateClass: 'done',
    title: 'Validação Técnica',
    description:
      'Modelagem 3D da case, circuito integrado com ESP32-C3, sensor LiDAR validado em bancada e filtros de inclinação.',
    highlights: ['CAD 3D da carcaça', 'Circuito ESP32-C3', 'Bancada LiDAR ToF', 'Filtros de inclinação'],
  },
  {
    code: '02',
    status: 'Objetivo Atual',
    stateClass: 'active',
    title: 'Protótipo Funcional',
    description:
      'Impressão 3D da case (ASA + TPU 95A), montagem final, ergonomia e autonomia.',
    highlights: ['Impressão ASA + TPU 95A', 'Montagem final compacta', 'Testes de ergonomia', 'Otimização de autonomia'],
  },
  {
    code: '03',
    status: 'Próximos Passos',
    stateClass: 'next',
    title: 'Validação em Campo & Escala',
    description:
      'Testes práticos com voluntários com deficiência visual, parcerias com associações e unidades piloto.',
    highlights: ['Voluntários em percurso real', 'Parcerias com associações', 'Produção de unidades piloto'],
  },
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="section section-ice">
      <div className="container">
        <div className="reveal-up" style={{ maxWidth: '68ch' }}>
          <div className="section-eyebrow">03 • Roadmap &amp; Evolução do Projeto</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Da bancada eletrônica à validação em campo com usuários reais.
          </h2>
          <p className="section-lead">
            Desenvolvimento iterativo orientado por engenharia aplicada na UFC Campus Sobral para
            entregar confiabilidade mecânica, conforto tátil e escala social.
          </p>
        </div>

        <div className="roadmap-wrapper">
          <div className="roadmap-track-line" aria-hidden="true">
            <div className="roadmap-track-progress" />
          </div>

          <div className="roadmap-grid">
            {STAGES.map((stage) => {
              const isCurrent = stage.stateClass === 'active';
              const isDone = stage.stateClass === 'done';

              return (
                <article
                  key={stage.code}
                  className={`reveal-up roadmap-card ${isCurrent ? 'roadmap-card-current' : ''}`}
                >
                  <div className="roadmap-node-row">
                    <div className={`roadmap-node roadmap-node-${stage.stateClass}`}>
                      {isDone ? <Check size={22} strokeWidth={2.8} /> : stage.code}
                    </div>
                    <span className={`status-pill status-${stage.stateClass}`}>
                      Etapa {stage.code} ({stage.status})
                    </span>
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: '#0F172A',
                        marginBottom: 10,
                      }}
                    >
                      {stage.title}
                    </h3>
                    <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {stage.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 8,
                      paddingTop: 14,
                      borderTop: '1px solid var(--border-subtle)',
                      marginTop: 'auto',
                    }}
                  >
                    {stage.highlights.map((item) => (
                      <span key={item} className="spec-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div
          className="reveal-up"
          style={{
            marginTop: 32,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 26px',
            borderRadius: 16,
            background: '#FFFFFF',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Layers size={20} color="#2563EB" />
            <span style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: '#0F172A' }}>Marco atual:</strong> integração mecânica final
              em ASA + TPU 95A com eletrônica embarcada para ensaios ergonômicos.
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: '#0284C7' }}>
            <Users size={16} />
            <span>FOCO EM USABILIDADE REAL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
