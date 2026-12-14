import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback silently if clipboard permission is unavailable
    }
  };

  return (
    <footer id="contato" className="site-footer">
      <div className="container">
        {/* Direct Contact Highlight Band */}
        <div className="footer-contact-band">
          <div className="footer-contact-intro">
            <span className="section-eyebrow" style={{ marginBottom: 8 }}>
              Contato &amp; Parcerias
            </span>
            <h2 className="footer-contact-title">
              Quer apoiar, testar ou conhecer o GuiAR de perto?
            </h2>
            <p className="footer-contact-desc">
              Canal direto com a equipe de desenvolvimento para parcerias institucionais,
              associações de pessoas com deficiência visual e testes em campo.
            </p>
          </div>

          <div className="footer-contact-cards">
            <div className="contact-action-card">
              <div className="contact-icon-wrap" aria-hidden="true">
                <Phone size={20} />
              </div>
              <div className="contact-card-body">
                <span className="contact-card-label">Telefone / WhatsApp</span>
                <a href="tel:+5586988572298" className="contact-card-value">
                  (86) 98857-2298
                </a>
              </div>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy('86988572298', 'phone')}
                  aria-label="Copiar telefone 86988572298"
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'phone' ? 'Copiado' : 'Copiar'}</span>
                </button>
                <a
                  href="https://wa.me/5586988572298"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-pill"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-action-card">
              <div className="contact-icon-wrap" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div className="contact-card-body">
                <span className="contact-card-label">E-mail Direto</span>
                <a href="mailto:guimxac14@gmail.com" className="contact-card-value">
                  guimxac14@gmail.com
                </a>
              </div>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy('guimxac14@gmail.com', 'email')}
                  aria-label="Copiar e-mail guimxac14@gmail.com"
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'email' ? 'Copiado' : 'Copiar'}</span>
                </button>
                <a href="mailto:guimxac14@gmail.com" className="contact-link-pill">
                  <span>Enviar e-mail</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Columns */}
        <div className="footer-grid">
          <div>
            <a href="#topo" className="brand-logo" style={{ marginBottom: 14 }}>
              <span className="brand-gui">Gui</span>
              <span className="brand-ar">AR</span>
              <span className="brand-dot" aria-hidden="true" />
            </a>
            <p
              style={{
                fontSize: '0.98rem',
                fontWeight: 700,
                color: '#0F172A',
                maxWidth: '44ch',
                marginBottom: 10,
              }}
            >
              Inovação Assistiva e Tecnologia para Inclusão • Engenharia da Computação – UFC Campus
              Sobral
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '48ch' }}>
              Módulo inteligente acoplável e 100% offline para detecção de obstáculos aéreos com
              sensor LiDAR direcional, processamento ESP32-C3 e alerta tátil discreto.
            </p>
          </div>

          <div>
            <div className="footer-col-heading">Navegação</div>
            <ul className="footer-nav-list">
              <li><a href="#problema">O Problema</a></li>
              <li><a href="#tecnologia">Tecnologia &amp; Simulador</a></li>
              <li><a href="#diferenciais">Diferenciais</a></li>
              <li><a href="#roadmap">Roadmap</a></li>
              <li><a href="#equipe">Equipe &amp; Apoio</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-heading">Instituição &amp; Contato</div>
            <div className="footer-info-list">
              <div className="footer-info-row">
                <MapPin size={18} color="#0284C7" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Universidade Federal do Ceará — Campus Sobral
                  <br />
                  Engenharia da Computação • Sobral, CE
                </span>
              </div>
              <div className="footer-info-row">
                <Phone size={18} color="#0284C7" style={{ flexShrink: 0 }} />
                <a href="tel:+5586988572298" className="footer-info-link">
                  (86) 98857-2298
                </a>
              </div>
              <div className="footer-info-row">
                <Mail size={18} color="#0284C7" style={{ flexShrink: 0 }} />
                <a href="mailto:guimxac14@gmail.com" className="footer-info-link">
                  guimxac14@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Projeto GuiAR • UFC Campus Sobral. Tecnologia Assistiva Nacional.</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700 }}>
            UFC • UFC INOVA • CNPq
          </span>
        </div>
      </div>
    </footer>
  );
}
