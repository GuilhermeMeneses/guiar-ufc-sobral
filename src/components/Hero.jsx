import React, { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';

export default function Hero() {
  const [guiarActive, setGuiarActive] = useState(true);

  return (
    <section id="topo" className="hero-section engineering-grid-bg">
      <div className="hero-bg-accent" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content-col">
          <div className="hero-reveal hero-tag">
            <span>Tecnologia Assistiva • Engenharia da Computação UFC Sobral</span>
          </div>

          <h1 className="hero-reveal hero-title">
            <span className="hero-title-accent">GuiAR</span>: Tecnologia Assistiva Inteligente Contra Obstáculos Aéreos
          </h1>

          <p className="hero-reveal hero-subtitle">
            O GuiAR é um módulo inteligente acoplável e 100% offline que transforma qualquer
            bengala tradicional em uma ferramenta de detecção contra obstáculos aéreos. Equipado
            com sensor LiDAR direcional, processamento embarcado no ESP32, alerta tátil
            discreto e case ergonômica com identificação em Braille, o dispositivo protege a
            região acima da cintura sem obrigar o usuário a trocar sua bengala atual.
          </p>

          <div className="hero-reveal hero-cta-row">
            <a href="#tecnologia" className="btn btn-primary">
              <span>Explorar Engenharia</span>
              <ArrowRight size={18} />
            </a>
            <a href="#roadmap" className="btn btn-secondary">
              <Compass size={18} />
              <span>Ver Roadmap do Projeto</span>
            </a>
          </div>

          <div className="hero-reveal hero-specs-strip">
            <div className="hero-spec-item">
              <span className="hero-spec-value">100% Offline</span>
              <span className="hero-spec-label">Microcontrolador ESP32</span>
            </div>
            <div className="hero-spec-item">
              <span className="hero-spec-value">LiDAR ToF</span>
              <span className="hero-spec-label">Varredura Aérea Direcional</span>
            </div>
            <div className="hero-spec-item">
              <span className="hero-spec-value">ASA + TPU 95A</span>
              <span className="hero-spec-label">Engate Universal + Braille</span>
            </div>
          </div>
        </div>

        <div
          className="hero-reveal hero-diagram-card"
          aria-label="Diagrama técnico comparativo do alcance aéreo GuiAR versus bengala tradicional"
        >
          <div className="diagram-header">
            <div>
              <div className="diagram-code">ESQUEMÁTICO CAD 01 — ENVELOPE DE DETECÇÃO</div>
              <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0F172A' }}>
                {guiarActive
                  ? 'Proteção Aérea Ativa (Acima da Cintura)'
                  : 'Bengala Isolada (Ponto Cego Crítico)'}
              </div>
            </div>

            <div className="diagram-toggle-group" role="group" aria-label="Modo de visualização do diagrama">
              <button
                type="button"
                className={`diagram-toggle-btn ${!guiarActive ? 'active-danger' : ''}`}
                onClick={() => setGuiarActive(false)}
              >
                Sem GuiAR
              </button>
              <button
                type="button"
                className={`diagram-toggle-btn ${guiarActive ? 'active' : ''}`}
                onClick={() => setGuiarActive(true)}
              >
                Com GuiAR
              </button>
            </div>
          </div>

          <div className="diagram-canvas-wrap">
            <svg
              viewBox="0 0 580 410"
              width="100%"
              height="auto"
              role="img"
              aria-label="Ilustração técnica comparando a varredura aérea do GuiAR com o alcance no solo da bengala tradicional"
            >
              <defs>
                <linearGradient id="lidarConeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="groundZoneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#64748B" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#64748B" stopOpacity="0.03" />
                </linearGradient>
                <pattern id="techGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.75" />
                </pattern>
                <marker id="arrowBlue" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#2563EB" />
                </marker>
                <marker id="arrowSlate" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#475569" />
                </marker>
              </defs>

              <rect x="0" y="0" width="580" height="410" fill="url(#techGrid)" />

              {/* Left vertical elevation scale axis */}
              <g id="elevation-axis">
                <line x1="48" y1="45" x2="48" y2="352" stroke="#94A3B8" strokeWidth="1.4" />
                {[
                  { y: 352, label: '0,0 m' },
                  { y: 270, label: '0,8 m' },
                  { y: 222, label: '1,0 m' },
                  { y: 120, label: '1,7 m' },
                  { y: 65, label: '2,0 m' },
                ].map((tick) => (
                  <g key={tick.label}>
                    <line x1="42" y1={tick.y} x2="54" y2={tick.y} stroke="#475569" strokeWidth="1.5" />
                    <text
                      x="38"
                      y={tick.y + 3.5}
                      textAnchor="end"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#334155"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}
              </g>

              {/* Ground datum plane */}
              <line x1="48" y1="352" x2="556" y2="352" stroke="#0F172A" strokeWidth="2.2" />

              {/* Horizontal threshold lines */}
              <line x1="54" y1="222" x2="556" y2="222" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="5 4" />
              <text x="64" y="214" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#475569">
                LIMITE DA CINTURA (h ≈ 0,95 m)
              </text>

              <line x1="54" y1="88" x2="556" y2="88" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="5 4" />
              <text x="64" y="80" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#475569">
                ZONA DE TRONCO E CABEÇA (1,20 m – 1,95 m)
              </text>

              {/* Overhead Obstacle: Architectural Sign + Branch */}
              <g transform="translate(392, 76)">
                {/* Structural support mast */}
                <rect x="132" y="0" width="12" height="276" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" rx="2" />
                {/* Cantilever arm */}
                <line x1="60" y1="42" x2="132" y2="42" stroke="#64748B" strokeWidth="3.5" />
                {/* Aerial sign / overhang box */}
                <rect
                  x="0"
                  y="24"
                  width="82"
                  height="42"
                  rx="6"
                  fill={guiarActive ? '#EFF6FF' : '#FEF2F2'}
                  stroke={guiarActive ? '#2563EB' : '#DC2626'}
                  strokeWidth="2.2"
                />
                <text
                  x="41"
                  y="42"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                  fill={guiarActive ? '#1D4ED8' : '#B91C1C'}
                >
                  OBSTÁCULO
                </text>
                <text
                  x="41"
                  y="56"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#334155"
                >
                  AÉREO (1,65 m)
                </text>
              </g>

              {/* Ground obstacle */}
              <rect x="315" y="334" width="28" height="18" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
              <text x="329" y="328" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#475569">
                SOLO
              </text>

              {/* User Technical Silhouette */}
              <g id="user-figure">
                <circle cx="136" cy="112" r="20" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
                <path
                  d="M 118 140 C 118 134, 154 134, 154 140 L 160 226 L 112 226 Z"
                  fill="#F8FAFC"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M 122 226 L 110 350" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M 148 226 L 170 350" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
                <path
                  d="M 150 150 L 184 198 L 198 212"
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Traditional Cane */}
              <line x1="194" y1="208" x2="312" y2="350" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="294" y1="329" x2="312" y2="350" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
              <circle cx="312" cy="350" r="4.5" fill="#0F172A" />

              {/* Ground Sweep Dimension */}
              <path d="M 198 352 L 312 352 L 348 320 L 312 352 Z" fill="url(#groundZoneGrad)" />
              <line x1="198" y1="368" x2="306" y2="368" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrowSlate)" />
              <rect x="206" y="375" width="128" height="22" rx="5" fill="#F1F5F9" stroke="#CBD5E1" />
              <text
                x="270"
                y="390"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                fill="#0F172A"
              >
                SOLO: 0m – 0,8m
              </text>

              {/* GuiAR Clip-on CAD Unit on 1st Segment */}
              <g transform="translate(218, 237) rotate(50)">
                {/* TPU 95A Quick Clip */}
                <rect x="-14" y="-6" width="28" height="12" rx="3" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.4" />
                {/* ASA Main Housing */}
                <rect
                  x="-12"
                  y="-20"
                  width="24"
                  height="40"
                  rx="6"
                  fill={guiarActive ? '#2563EB' : '#94A3B8'}
                  stroke="#0F172A"
                  strokeWidth="1.8"
                />
                {/* LiDAR ToF optical window */}
                <circle cx="0" cy="-9" r="3.8" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1" />
              </g>

              {guiarActive ? (
                <g>
                  {/* Directional 22° LiDAR ToF Cone */}
                  <polygon
                    points="226,228 392,88 430,172"
                    fill="url(#lidarConeGrad)"
                    stroke="#0284C7"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                  />
                  {/* Optical Centerline Ray */}
                  <line x1="226" y1="228" x2="392" y2="122" stroke="#2563EB" strokeWidth="2.6" />
                  {/* Target Impact Point */}
                  <circle cx="392" cy="122" r="6.5" fill="#2563EB" />
                  <circle
                    cx="392"
                    cy="122"
                    r="16"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2"
                    className="pulse-ring-anim"
                  />

                  {/* Haptic Vibration Rings on Handle */}
                  <circle
                    cx="198"
                    cy="212"
                    r="15"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.2"
                    className="pulse-ring-anim"
                  />

                  {/* Engineering Callout: LiDAR Cone */}
                  <g transform="translate(242, 114)">
                    <rect width="140" height="40" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.6" />
                    <text x="10" y="16" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#2563EB">
                      LiDAR ToF • FEIXE 22°
                    </text>
                    <text x="10" y="31" fontSize="10" fontWeight="700" fill="#0F172A">
                      Varredura aérea ativa
                    </text>
                  </g>

                  {/* Engineering Callout: Haptic Handle */}
                  <g transform="translate(56, 152)">
                    <rect width="128" height="38" rx="8" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.4" />
                    <text x="10" y="16" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#0284C7">
                      ALERTA HÁPTICO
                    </text>
                    <text x="10" y="30" fontSize="9.8" fontWeight="700" fill="#0F172A">
                      Vibração proporcional
                    </text>
                  </g>
                </g>
              ) : (
                <g>
                  {/* Blind Spot Critical Box */}
                  <rect
                    x="198"
                    y="98"
                    width="186"
                    height="116"
                    rx="10"
                    fill="#FEF2F2"
                    fillOpacity="0.82"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                  />
                  <text
                    x="291"
                    y="148"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#B91C1C"
                  >
                    PONTO CEGO CRÍTICO
                  </text>
                  <text
                    x="291"
                    y="168"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#7F1D1D"
                  >
                    Sem leitura acima da cintura
                  </text>
                  <text
                    x="291"
                    y="186"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#991B1B"
                  >
                    Risco de colisão tronco/cabeça
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="diagram-legend">
            <span className="legend-item">
              <span className="legend-swatch" style={{ background: '#2563EB' }} />
              Feixe LiDAR GuiAR (Tronco e Cabeça)
            </span>
            <span className="legend-item">
              <span className="legend-swatch" style={{ background: '#64748B' }} />
              Varredura Bengala Comum (0m – 0,8m)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
