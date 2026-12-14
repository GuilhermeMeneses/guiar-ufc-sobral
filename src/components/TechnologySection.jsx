import React from 'react';
import {
  Activity,
  Box,
  Cpu,
  Radio,
} from 'lucide-react';
import CadShowcase from './CadShowcase';
import LidarSimulator from './LidarSimulator';

// Tactile Braille pattern SVG for "GUIAR" (Portuguese Grade 1 Braille dots)
// G: (1,2,4,5), U: (1,3,6), I: (2,4), A: (1), R: (1,2,3,5)
const BRAILLE_CELLS = [
  { char: 'G', dots: [1, 2, 4, 5] },
  { char: 'U', dots: [1, 3, 6] },
  { char: 'I', dots: [2, 4] },
  { char: 'A', dots: [1] },
  { char: 'R', dots: [1, 2, 3, 5] },
];

const DOT_COORDS = {
  1: { cx: 6, cy: 6 },
  2: { cx: 6, cy: 14 },
  3: { cx: 6, cy: 22 },
  4: { cx: 14, cy: 6 },
  5: { cx: 14, cy: 14 },
  6: { cx: 14, cy: 22 },
};

export default function TechnologySection() {
  return (
    <section id="tecnologia" className="section section-white">
      <div className="container">
        <div className="reveal-up" style={{ maxWidth: '72ch' }}>
          <div className="section-eyebrow">02 • Arquitetura do Protótipo</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Quatro pilares de engenharia para leitura aérea precisa em tempo real.
          </h2>
          <p className="section-lead">
            Cada subsistema do GuiAR foi projetado para eliminar falsos alertas durante a caminhada
            urbana e responder em milissegundos sem depender de nuvem ou smartphone.
          </p>
        </div>

        {/* Bento Grid: 4 Engineering Pillars */}
        <div className="bento-grid">
          {/* Card 1 */}
          <article className="reveal-up bento-card bento-span-7">
            <div>
              <div className="bento-card-header" style={{ marginBottom: 18 }}>
                <span className="bento-icon" aria-hidden="true">
                  <Radio size={22} />
                </span>
                <span className="bento-pillar-tag">PILAR 01 • SENSORIAMENTO ÓPTICO</span>
              </div>
              <h3 className="bento-title">
                Varredura Aérea Direcional por Sensor LiDAR
              </h3>
              <p className="bento-text">
                Sensor LiDAR Time-of-Flight (ToF) posicionado em ângulo diagonal para varredura
                contínua e focalizada à frente do tronco e cabeça, evitando os falsos alertas de
                paredes laterais comuns nos sensores ultrassônicos.
              </p>
            </div>
            <div className="bento-spec-footer">
              <span className="spec-pill">Time-of-Flight (ToF)</span>
              <span className="spec-pill">Feixe Estreito Focalizado</span>
              <span className="spec-pill">Ângulo Diagonal Calibrado</span>
            </div>
          </article>

          {/* Card 2 */}
          <article className="reveal-up bento-card bento-span-5">
            <div>
              <div className="bento-card-header" style={{ marginBottom: 18 }}>
                <span className="bento-icon" aria-hidden="true">
                  <Cpu size={22} />
                </span>
                <span className="bento-pillar-tag">PILAR 02 • FIRMWARE EMBARCADO</span>
              </div>
              <h3 className="bento-title">
                Processamento Embarcado 100% Offline (ESP32-C3)
              </h3>
              <p className="bento-text">
                Microcontrolador ESP32-C3 SuperMini com firmware proprietário e filtros digitais de
                inclinação e distância que eliminam falsos positivos do movimento pendular da
                caminhada. Resposta em milissegundos sem depender de internet, celular ou Bluetooth.
              </p>
            </div>
            <div className="bento-spec-footer">
              <span className="spec-pill">ESP32-C3 SuperMini</span>
              <span className="spec-pill">Filtro Pendular Digital</span>
              <span className="spec-pill">Latência &lt; 15 ms</span>
            </div>
          </article>

          {/* Card 3 */}
          <article className="reveal-up bento-card bento-span-5">
            <div>
              <div className="bento-card-header" style={{ marginBottom: 18 }}>
                <span className="bento-icon" aria-hidden="true">
                  <Activity size={22} />
                </span>
                <span className="bento-pillar-tag">PILAR 03 • INTERFACE HÁPTICA</span>
              </div>
              <h3 className="bento-title">
                Feedback Tátil e Sonoro Discreto
              </h3>
              <p className="bento-text">
                Motor de vibração silenciosa próximo à empunhadura com intensidade proporcional à
                proximidade do obstáculo + sinalização sonora auxiliar, sem isolar o usuário dos
                sons urbanos.
              </p>
            </div>
            <div className="bento-spec-footer">
              <span className="spec-pill">PWM Proporcional</span>
              <span className="spec-pill">Audibilidade Urbana Livre</span>
              <span className="spec-pill">Alerta Sonoro Auxiliar</span>
            </div>
          </article>

          {/* Card 4 */}
          <article className="reveal-up bento-card bento-span-7">
            <div>
              <div className="bento-card-header" style={{ marginBottom: 18 }}>
                <span className="bento-icon" aria-hidden="true">
                  <Box size={22} />
                </span>
                <span className="bento-pillar-tag">PILAR 04 • MANUFATURA ADITIVA</span>
              </div>
              <h3 className="bento-title">
                Design Industrial Modular e Acessível (ASA + TPU 95A)
              </h3>
              <p className="bento-text">
                Carcaça ergonômica em CAD 3D fabricada em ASA (resistente a sol e impactos),
                identificação tátil em Braille na tampa superior, recarga via USB-C e engate rápido
                universal em TPU 95A no primeiro gomo da bengala sem afetar a dobra ou o equilíbrio.
              </p>
            </div>

            {/* Tactile Braille Badge inside Card 4 */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                padding: '14px 18px',
                borderRadius: 12,
                background: 'var(--bg-ice)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    letterSpacing: '0.05em',
                  }}
                >
                  IDENTIFICAÇÃO TÁTIL NA TAMPA SUPERIOR
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Relevo Braille integrado ao molde CAD 3D (&ldquo;GUIAR&rdquo;)
                </div>
              </div>

              <div
                style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                aria-label="Representação dos pontos em Braille da palavra GUIAR"
              >
                {BRAILLE_CELLS.map((cell) => (
                  <div
                    key={cell.char}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <svg width="20" height="28" viewBox="0 0 20 28" aria-hidden="true">
                      <rect
                        x="0.5"
                        y="0.5"
                        width="19"
                        height="27"
                        rx="4"
                        fill="#FFFFFF"
                        stroke="#CBD5E1"
                      />
                      {[1, 2, 3, 4, 5, 6].map((dotNum) => {
                        const active = cell.dots.includes(dotNum);
                        const pos = DOT_COORDS[dotNum];
                        return (
                          <circle
                            key={dotNum}
                            cx={pos.cx}
                            cy={pos.cy}
                            r={active ? 2.3 : 1.1}
                            fill={active ? '#0F172A' : '#CBD5E1'}
                          />
                        );
                      })}
                    </svg>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: 'var(--accent-blue)',
                      }}
                    >
                      {cell.char}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bento-spec-footer">
              <span className="spec-pill">ASA Anti-UV &amp; Impacto</span>
              <span className="spec-pill">Engate Rápido TPU 95A</span>
              <span className="spec-pill">Recarga USB-C</span>
            </div>
          </article>
        </div>

        {/* Real 3D CAD Hardware Showcase */}
        <CadShowcase />

        {/* Interactive Bench Simulator */}
        <LidarSimulator />
      </div>
    </section>
  );
}
