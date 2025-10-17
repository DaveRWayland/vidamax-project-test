import React, { useState } from 'react';
import Button from '@components/Button/Button';
import { SiniestroType } from 'types';
import { SINIESTRO_FALLECIMIENTO, SINIESTRO_FUNERARIO } from '@utils/constants';
import './Siniestro.scss';
import '../../styles/_variables';

const Siniestro: React.FC = () => {
  const [activeType, setActiveType] = useState<SiniestroType>('fallecimiento');

  const currentData = activeType === 'fallecimiento' ? SINIESTRO_FALLECIMIENTO : SINIESTRO_FUNERARIO;

  return (
    <div className="siniestro">
      <div className="siniestro__container">
        {/* Header */}
        <div className="siniestro__header">
          <h2 className="siniestro__title">¿Tienes un siniestro?</h2>
          <p className="siniestro__intro">
            Estamos aquí para apoyarte en este momento difícil. Selecciona el tipo de asistencia que necesitas y sigue
            los pasos indicados.
          </p>
        </div>

        {/* Botones de navegación */}
        <div className="siniestro__nav">
          <Button
            variant={activeType === 'fallecimiento' ? 'primary' : 'outline'}
            onClick={() => setActiveType('fallecimiento')}
            className="siniestro__nav-button"
          >
            Reclamación por Fallecimiento
          </Button>
          <Button
            variant={activeType === 'funerario' ? 'primary' : 'outline'}
            onClick={() => setActiveType('funerario')}
            className="siniestro__nav-button"
          >
            Servicio Funerario
          </Button>
        </div>

        {/* Contenido dinámico */}
        <div className="siniestro__content">
          <div className="siniestro__info">
            <h3 className="siniestro__subtitle">{currentData.title}</h3>
            <p className="siniestro__description">{currentData.description}</p>
          </div>

          {/* Pasos */}
          <div className="siniestro__steps">
            {currentData.steps.map((step, index) => (
              <div key={step.id} className="siniestro__step">
                <div className="siniestro__step-number">{index + 1}</div>
                <div className="siniestro__step-content">
                  <h4 className="siniestro__step-title">{step.title}</h4>
                  <p className="siniestro__step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Documentos requeridos */}
          <div className="siniestro__documents">
            <h3 className="siniestro__documents-title">Documentos Requeridos</h3>
            <ul className="siniestro__documents-list">
              {currentData.documentos.map(doc => (
                <li key={doc.id} className="siniestro__document-item">
                  <div className="siniestro__document-header">
                    <span className="siniestro__document-icon">{doc.obligatorio ? '📄' : '📋'}</span>
                    <span className="siniestro__document-name">{doc.nombre}</span>
                    {doc.obligatorio && <span className="siniestro__document-badge">Obligatorio</span>}
                  </div>
                  <p className="siniestro__document-description">{doc.descripcion}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA de contacto */}
          <div className="siniestro__contact">
            <div className="siniestro__contact-card">
              <h4 className="siniestro__contact-title">¿Necesitas ayuda inmediata?</h4>
              <p className="siniestro__contact-text">Nuestro equipo está disponible 24/7 para atenderte</p>
              <div className="siniestro__contact-info">
                <span className="siniestro__contact-phone">📞 800-123-4567</span>
                <span className="siniestro__contact-email">✉️ siniestros@segurosaz teca.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Siniestro;
