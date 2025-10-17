import React from 'react';
import Accordion from '@components/Accordion/Accordion';
import { FAQ_ITEMS, DESCRIPCION_INTRO } from '@utils/constants';
import './Descripcion.scss';
import imgVidamax from '@assets/images/vidamax-image.png';

const Descripcion: React.FC = () => {
  return (
    <div className="descripcion">
      <div className="descripcion__container">
        <section className="descripcion__hero">
          <div className="descripcion__hero-content">
            <section className="descripcion__faq">
              <Accordion items={FAQ_ITEMS} />
            </section>
          </div>

          <div className="descripcion__hero-image">
            <img src={imgVidamax} alt="Familia sonriendo junta" loading="lazy" className="descripcion__image" />
          </div>
        </section>
        <section className="descripcion__benefits">
          <h3 className="descripcion__section-title">¿Por qué elegir Nuevo Vidamax?</h3>

          <div className="descripcion__benefits-grid">
            <div className="descripcion__benefit-card">
              <div className="descripcion__benefit-icon">🛡️</div>
              <h4 className="descripcion__benefit-title">Protección Total</h4>
              <p className="descripcion__benefit-text">
                Cobertura completa que incluye indemnización por fallecimiento y servicios funerarios sin costo
                adicional.
              </p>
            </div>

            <div className="descripcion__benefit-card">
              <div className="descripcion__benefit-icon">⚡</div>
              <h4 className="descripcion__benefit-title">Proceso Rápido</h4>
              <p className="descripcion__benefit-text">
                Contratación en línea en menos de 10 minutos, sin exámenes médicos para montos estándar.
              </p>
            </div>

            <div className="descripcion__benefit-card">
              <div className="descripcion__benefit-icon">💰</div>
              <h4 className="descripcion__benefit-title">Precios Accesibles</h4>
              <p className="descripcion__benefit-text">
                Planes desde $299 MXN mensuales con coberturas que se ajustan a tu presupuesto y necesidades.
              </p>
            </div>

            <div className="descripcion__benefit-card">
              <div className="descripcion__benefit-icon">📞</div>
              <h4 className="descripcion__benefit-title">Atención 24/7</h4>
              <p className="descripcion__benefit-text">
                Soporte disponible todos los días del año para ayudarte cuando más lo necesitas.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Descripcion;
