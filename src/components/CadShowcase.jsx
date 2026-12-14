import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Layers, RotateCcw } from 'lucide-react';

const DEFAULT_CAD_SRC = `${import.meta.env.BASE_URL}images/guiar-cad.jpg`;

const CAD_ANATOMY = [
  {
    step: '01',
    title: 'Face Frontal Inclinada (LiDAR ToF)',
    desc: 'Alojamento em ângulo diagonal para leitura óptica contínua acima da cintura, evitando paredes laterais.',
  },
  {
    step: '02',
    title: 'Tampa Superior com Braille Tátil',
    desc: 'Relevo em Braille integrado diretamente ao modelo CAD 3D, aliado ao emissor sonoro auxiliar.',
  },
  {
    step: '03',
    title: 'Carcaça Estrutural em ASA',
    desc: 'Chassi leve e resistente a raios UV, chuva e impactos cotidianos, com marcação lateral GuiAR.',
  },
  {
    step: '04',
    title: 'Engate Universal em TPU 95A',
    desc: 'Bucha flexível interna e manípulo de aperto rápido para fixação segura no 1º gomo da bengala.',
  },
];

export default function CadShowcase() {
  const [imageSrc, setImageSrc] = useState(DEFAULT_CAD_SRC);
  const [customFileName, setCustomFileName] = useState('');
  const objectUrlRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;
    setImageSrc(nextUrl);
    setCustomFileName(file.name);
  };

  const handleReset = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setImageSrc(DEFAULT_CAD_SRC);
    setCustomFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="reveal-up cad-showcase-card" aria-label="Modelo CAD 3D do módulo acoplável GuiAR">
      <div className="cad-showcase-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Layers size={18} color="#2563EB" />
          <div>
            <div className="diagram-code">PROJETO MECÂNICO • RENDER CAD 3D DO PROTÓTIPO</div>
            <div style={{ fontWeight: 800, fontSize: '1.02rem', color: '#0F172A' }}>
              Anatomia do módulo acoplável GuiAR (ASA + TPU 95A)
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
            id="cad-image-upload"
          />
          <button
            type="button"
            className="cad-upload-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImagePlus size={15} />
            <span>{customFileName ? 'Trocar imagem' : 'Anexar / Trocar imagem'}</span>
          </button>

          {customFileName && (
            <button
              type="button"
              className="cad-reset-btn"
              onClick={handleReset}
              title="Restaurar imagem CAD padrão"
            >
              <RotateCcw size={14} />
              <span>Restaurar CAD</span>
            </button>
          )}
        </div>
      </div>

      <div className="cad-showcase-grid">
        <div className="cad-image-stage">
          <div className="cad-image-frame">
            <img
              src={imageSrc}
              alt="Modelo CAD 3D do módulo GuiAR acoplado ao tubo da bengala, mostrando sensor LiDAR frontal inclinado, identificação em Braille no topo e engate rápido inferior"
              className="cad-render-img"
            />
          </div>
          <div className="cad-image-caption">
            <span>
              {customFileName
                ? `Imagem anexada: ${customFileName}`
                : 'Conjunto CAD 3D oficial — Case ASA + bucha TPU 95A + fixação universal'}
            </span>
            <span className="cad-scale-tag">ESCALA 1:1 • ACOPLAMENTO 1º GOMO</span>
          </div>
        </div>

        <div className="cad-anatomy-list">
          {CAD_ANATOMY.map((item) => (
            <div key={item.step} className="cad-anatomy-item">
              <span className="cad-step-badge">{item.step}</span>
              <div>
                <h4 className="cad-anatomy-title">{item.title}</h4>
                <p className="cad-anatomy-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
