import React, { useMemo, useState } from 'react';
import { Sliders, Volume2, Waves } from 'lucide-react';

const PRESETS = [
  { label: '2,40 m • Livre', value: 240 },
  { label: '1,45 m • Suave', value: 145 },
  { label: '0,85 m • Médio', value: 85 },
  { label: '0,40 m • Crítico', value: 40 },
];

const OBSTACLES = [
  { id: 'galho', label: 'Galho Baixo' },
  { id: 'placa', label: 'Placa Aérea' },
  { id: 'toldo', label: 'Toldo Comercial' },
];

export default function LidarSimulator() {
  const [distanceCm, setDistanceCm] = useState(85);
  const [obstacleType, setObstacleType] = useState('galho');
  const [pendulumFilter, setPendulumFilter] = useState(true);

  const telemetry = useMemo(() => {
    const maxRange = 200;
    const detected = distanceCm <= maxRange;

    let intensity = 0;
    let statusLabel = 'Via Livre';
    let statusColor = '#0284C7';
    let pulseFreq = 'Standby';
    let pulseSpeed = '2.4s';
    let audioText = 'Silencioso';
    let ledColor = '#16A34A';

    if (detected) {
      const normalized = Math.min(1, Math.max(0.15, (maxRange - distanceCm) / (maxRange - 30)));
      intensity = Math.round(normalized * 100);

      if (distanceCm <= 60) {
        statusLabel = 'Proximidade Iminente';
        statusColor = '#DC2626';
        ledColor = '#DC2626';
        pulseFreq = 'Contínuo • 180 Hz';
        pulseSpeed = '0.45s';
        audioText = 'Bipe Rápido Auxiliar';
      } else if (distanceCm <= 120) {
        statusLabel = 'Alerta Tátil Moderado';
        statusColor = '#2563EB';
        ledColor = '#2563EB';
        pulseFreq = 'Pulsado • 110 Hz';
        pulseSpeed = '0.85s';
        audioText = 'Tom Curto Discreto';
      } else {
        statusLabel = 'Detecção Inicial';
        statusColor = '#0284C7';
        ledColor = '#0284C7';
        pulseFreq = 'Suave • 65 Hz';
        pulseSpeed = '1.35s';
        audioText = 'Silencioso (Apenas Tátil)';
      }
    }

    return {
      detected,
      intensity,
      statusLabel,
      statusColor,
      ledColor,
      pulseFreq,
      pulseSpeed,
      audioText,
      latencyMs: pendulumFilter ? '12 ms' : '8 ms (Sem filtro)',
    };
  }, [distanceCm, pendulumFilter]);

  // Map 30..250 cm to SVG X coordinate (190..470)
  const obstacleX = 190 + ((distanceCm - 30) / (250 - 30)) * 280;
  const obstacleLabel = OBSTACLES.find((o) => o.id === obstacleType)?.label || 'Obstáculo';
  const beamEndX = Math.min(410, obstacleX);

  // Generate clean PWM waveform bars to visualize haptic motor duty cycle
  const pwmBars = useMemo(() => {
    const activeBars = Math.round((telemetry.intensity / 100) * 16);
    return Array.from({ length: 16 }, (_, idx) => idx < activeBars);
  }, [telemetry.intensity]);

  return (
    <div
      className="reveal-up simulator-box"
      aria-label="Simulador interativo de detecção LiDAR e feedback tátil do GuiAR"
    >
      <div className="simulator-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Sliders size={20} color="#2563EB" />
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                fontWeight: 700,
                color: '#475569',
                letterSpacing: '0.05em',
              }}
            >
              BANCADA INTERATIVA • SIMULADOR TELEMÉTRICO LiDAR + HÁPTICO
            </div>
            <div style={{ fontWeight: 800, fontSize: '1.04rem', color: '#0F172A' }}>
              Teste a resposta proporcional do sensor ToF e do motor de vibração em tempo real
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPendulumFilter((v) => !v)}
          style={{
            padding: '8px 14px',
            borderRadius: 9,
            border: `1.5px solid ${pendulumFilter ? '#2563EB' : '#CBD5E1'}`,
            background: pendulumFilter ? '#EFF6FF' : '#FFFFFF',
            color: pendulumFilter ? '#1D4ED8' : '#334155',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 700,
          }}
        >
          Filtro Pendular ESP32-C3: {pendulumFilter ? 'ATIVO (±18°)' : 'DESATIVADO'}
        </button>
      </div>

      <div className="simulator-body">
        {/* Live Engineering CAD Testbench Canvas */}
        <div className="sim-stage">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 800,
                color: telemetry.statusColor,
              }}
            >
              STATUS: {telemetry.statusLabel.toUpperCase()}
            </span>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {OBSTACLES.map((obs) => (
                <button
                  key={obs.id}
                  type="button"
                  onClick={() => setObstacleType(obs.id)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: 7,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    border: `1px solid ${obstacleType === obs.id ? '#0284C7' : '#CBD5E1'}`,
                    background: obstacleType === obs.id ? '#E0F2FE' : '#F8FAFC',
                    color: obstacleType === obs.id ? '#0369A1' : '#334155',
                  }}
                >
                  {obs.label}
                </button>
              ))}
            </div>
          </div>

          <svg
            viewBox="0 0 550 245"
            width="100%"
            height="auto"
            role="img"
            aria-label={`Simulação técnica com obstáculo a ${(distanceCm / 100).toFixed(2)} metros`}
          >
            <defs>
              <pattern id="simGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
              </pattern>
            </defs>

            <rect x="0" y="0" width="550" height="245" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
            <rect x="0" y="0" width="550" height="245" rx="10" fill="url(#simGrid)" />

            {/* Distance calibration ticks */}
            {[
              { x: 190, label: '0,30 m' },
              { x: 266, label: '0,90 m' },
              { x: 343, label: '1,50 m' },
              { x: 410, label: '2,00 m (MAX)' },
              { x: 470, label: '2,50 m' },
            ].map((tick) => (
              <g key={tick.label}>
                <line x1={tick.x} y1="18" x2={tick.x} y2="206" stroke="#CBD5E1" strokeDasharray="4 4" />
                <text
                  x={tick.x}
                  y="224"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#475569"
                >
                  {tick.label}
                </text>
              </g>
            ))}

            {/* Reference floor line */}
            <line x1="20" y1="206" x2="530" y2="206" stroke="#0F172A" strokeWidth="2" />

            {/* Cane shaft & Grip */}
            <line x1="66" y1="74" x2="154" y2="205" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="66" cy="74" r="6.5" fill="#0F172A" />
            <text x="24" y="64" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#334155">
              EMPUNHADURA
            </text>

            {/* Haptic wave pulse on handle */}
            {telemetry.detected && (
              <circle
                cx="66"
                cy="74"
                r={10 + telemetry.intensity * 0.14}
                fill="none"
                stroke={telemetry.statusColor}
                strokeWidth="2.5"
                className="pulse-ring-anim"
                style={{ '--pulse-speed': telemetry.pulseSpeed }}
              />
            )}

            {/* GuiAR CAD Module on 1st Cane Segment */}
            <g transform="translate(96, 118) rotate(56)">
              <rect x="-11" y="-5" width="22" height="10" rx="2" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.2" />
              <rect x="-10" y="-17" width="20" height="34" rx="5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
              <circle cx="0" cy="-7" r="3" fill="#E0F2FE" />
              {/* ESP32-C3 telemetry status LED */}
              <circle cx="0" cy="7" r="2.6" fill={telemetry.ledColor} stroke="#FFFFFF" strokeWidth="0.8" />
            </g>

            {/* Optical LiDAR Cone (up to 2.00m limit) */}
            <polygon
              points={`105,112 ${beamEndX},42 ${beamEndX},132`}
              fill={telemetry.detected ? telemetry.statusColor : '#0284C7'}
              fillOpacity={telemetry.detected ? 0.14 : 0.06}
              stroke={telemetry.detected ? telemetry.statusColor : '#64748B'}
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            {/* Direct Laser Ray & Dimension Callout */}
            {telemetry.detected && (
              <g>
                <line
                  x1="105"
                  y1="112"
                  x2={obstacleX}
                  y2="82"
                  stroke={telemetry.statusColor}
                  strokeWidth="2.6"
                />
                <circle cx={obstacleX} cy="82" r="5" fill={telemetry.statusColor} />
                {/* Dimension callout line above beam */}
                <line
                  x1="105"
                  y1="30"
                  x2={obstacleX}
                  y2="30"
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <rect
                  x={(105 + obstacleX) / 2 - 34}
                  y="18"
                  width="68"
                  height="20"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                />
                <text
                  x={(105 + obstacleX) / 2}
                  y="31"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#0F172A"
                >
                  d={(distanceCm / 100).toFixed(2)}m
                </text>
              </g>
            )}

            {/* Movable Aerial Obstacle Block */}
            <g transform={`translate(${obstacleX}, 48)`}>
              <rect
                x="0"
                y="0"
                width="64"
                height="62"
                rx="8"
                fill={telemetry.detected ? '#FFFFFF' : '#F8FAFC'}
                stroke={telemetry.detected ? telemetry.statusColor : '#64748B'}
                strokeWidth="2.2"
              />
              <text
                x="32"
                y="26"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
                fill="#0F172A"
              >
                {(distanceCm / 100).toFixed(2)} m
              </text>
              <text
                x="32"
                y="43"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#334155"
              >
                {obstacleLabel.split(' ')[0]}
              </text>
            </g>
          </svg>

          {/* Vibration PWM Segmented Gauge */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.84rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: '#0F172A' }}>
                <Waves size={16} color={telemetry.statusColor} />
                Ciclo PWM do Motor Tátil (Empunhadura)
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: telemetry.statusColor }}>
                {telemetry.intensity}% PWM
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 4 }}>
              {pwmBars.map((isActive, idx) => (
                <div
                  key={idx}
                  style={{
                    height: 12,
                    borderRadius: 3,
                    background: isActive ? telemetry.statusColor : '#E2E8F0',
                    transition: 'background-color 0.16s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Controls & Telemetry Readouts */}
        <div className="sim-controls">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <label htmlFor="lidar-distance-range" style={{ fontWeight: 700, fontSize: '0.98rem', color: '#0F172A' }}>
                Distância do obstáculo aéreo
              </label>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: '#2563EB',
                }}
              >
                {(distanceCm / 100).toFixed(2).replace('.', ',')} m
              </span>
            </div>

            <input
              id="lidar-distance-range"
              type="range"
              min="30"
              max="250"
              step="5"
              value={distanceCm}
              onChange={(e) => setDistanceCm(Number(e.target.value))}
              className="sim-range-input"
            />

            <div className="sim-presets" style={{ marginTop: 12 }}>
              {PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  className={`sim-preset-btn ${distanceCm === preset.value ? 'active' : ''}`}
                  onClick={() => setDistanceCm(preset.value)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="telemetry-grid">
            <div className="telemetry-cell">
              <div className="telemetry-label">Leitura LiDAR ToF</div>
              <div className="telemetry-val" style={{ color: telemetry.statusColor }}>
                {distanceCm} cm
              </div>
            </div>
            <div className="telemetry-cell">
              <div className="telemetry-label">Latência ESP32-C3</div>
              <div className="telemetry-val">{telemetry.latencyMs}</div>
            </div>
            <div className="telemetry-cell">
              <div className="telemetry-label">Pulso Háptico</div>
              <div className="telemetry-val" style={{ fontSize: '0.96rem' }}>
                {telemetry.pulseFreq}
              </div>
            </div>
            <div className="telemetry-cell">
              <div className="telemetry-label">Sinal Sonoro Auxiliar</div>
              <div
                className="telemetry-val"
                style={{ fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Volume2 size={16} color="#0284C7" />
                <span>{telemetry.audioText}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
