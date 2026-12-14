import React from 'react';
import { Award } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    initials: 'ÁO',
    tag: 'DISCENTE UFC',
    name: 'Átila Oliveira',
    role: 'Sistemas & Firmware',
    detail:
      'Arquitetura de firmware embarcado no ESP32-C3, filtros digitais de inclinação e resposta em tempo real.',
    isAdvisor: false,
  },
  {
    initials: 'GM',
    tag: 'DISCENTE UFC',
    name: 'Guilherme Meneses',
    role: 'Modelagem 3D & Mecânica',
    detail:
      'Design industrial em CAD 3D, ergonomia da carcaça em ASA, Braille tátil e engate rápido em TPU 95A.',
    isAdvisor: false,
  },
  {
    initials: 'GM',
    tag: 'DISCENTE UFC',
    name: 'Gustavo Meneses',
    role: 'Hardware & Firmware',
    detail:
      'Integração eletrônica do módulo LiDAR ToF, gerenciamento de energia USB-C e controle háptico PWM.',
    isAdvisor: false,
  },
  {
    initials: 'TI',
    tag: 'ORIENTADOR UFC',
    name: 'Prof. Dr. Thiago Iashley',
    role: 'Orientação Técnica UFC',
    detail:
      'Direção acadêmica, rigor científico e validação metodológica na Engenharia da Computação (UFC Sobral).',
    isAdvisor: true,
  },
];

export default function TeamSection() {
  return (
    <section id="equipe" className="section section-white">
      <div className="container">
        <div className="reveal-up" style={{ maxWidth: '68ch' }}>
          <div className="section-eyebrow">04 • Equipe &amp; Orientação Acadêmica</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Engenharia da Computação com propósito social na UFC – Campus Sobral.
          </h2>
          <p className="section-lead">
            Time multidisciplinar dedicado ao desenvolvimento completo de hardware, firmware e
            manufatura assistiva acessível no interior do Ceará.
          </p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className={`reveal-up team-card ${member.isAdvisor ? 'team-card-advisor' : ''}`}
            >
              <div className="team-card-top">
                <div className="team-avatar" aria-hidden="true">
                  {member.initials}
                </div>
                <span className="team-tag">{member.tag}</span>
              </div>

              <div>
                <h3 className="team-name">{member.name}</h3>
                <div className="team-role">{member.role}</div>
              </div>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {member.detail}
              </p>
            </article>
          ))}
        </div>

        {/* Institutional Support Strip */}
        <div className="reveal-up institutional-strip">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: '#EFF6FF',
                border: '1px solid #BFDBFE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2563EB',
                flexShrink: 0,
              }}
            >
              <Award size={22} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: '#0284C7',
                  textTransform: 'uppercase',
                }}
              >
                Apoio Institucional e Fomento Científico
              </div>
              <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.04rem' }}>
                Pesquisa e inovação universitária com impacto em tecnologia assistiva
              </div>
            </div>
          </div>

          <div className="institution-badges">
            <span className="inst-pill">Universidade Federal do Ceará (UFC – Campus Sobral)</span>
            <span className="inst-pill">UFC Inova</span>
            <span className="inst-pill">CNPq</span>
          </div>
        </div>
      </div>
    </section>
  );
}
