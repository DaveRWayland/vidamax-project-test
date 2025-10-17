import React from "react";
import Button from "@components/Button/Button";
import { PLANES } from "@utils/constants";
import "./Planes.scss";

/**
 * Vista de Planes de Nuevo Vidamax
 * Muestra los diferentes planes disponibles con sus características
 */
const Planes: React.FC = () => {
  return (
    <div className="planes">
      <div className="planes__container">
        {/* Header */}
        <div className="planes__header">
          <h2 className="planes__title">Elige el Plan Perfecto para Ti</h2>
          <p className="planes__intro">
            Selecciona la cobertura que mejor se adapte a tus necesidades y
            presupuesto. Todos nuestros planes incluyen servicio funerario y
            atención 24/7.
          </p>
        </div>

        {/* Grid de planes */}
        <div className="planes__grid">
          {PLANES.map((plan) => (
            <div
              key={plan.id}
              className={`planes__card ${plan.isPopular ? "planes__card--popular" : ""}`}
            >
              {plan.isPopular && (
                <div className="planes__badge">Más Popular</div>
              )}

              <div className="planes__card-header">
                <h3 className="planes__card-title">{plan.name}</h3>
                <div className="planes__price">
                  <span className="planes__price-currency">
                    {plan.currency}
                  </span>
                  <span className="planes__price-amount">${plan.price}</span>
                  <span className="planes__price-period">/{plan.period}</span>
                </div>
              </div>

              <ul className="planes__benefits">
                {plan.benefits.map((benefit) => (
                  <li
                    key={benefit.id}
                    className={`planes__benefit ${
                      benefit.included
                        ? "planes__benefit--included"
                        : "planes__benefit--excluded"
                    }`}
                  >
                    <span className="planes__benefit-icon">
                      {benefit.included ? "✓" : "✗"}
                    </span>
                    <span className="planes__benefit-text">
                      {benefit.description}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="planes__features">
                {plan.features.map((feature) => (
                  <div key={feature.id} className="planes__feature">
                    <span className="planes__feature-label">
                      {feature.label}:
                    </span>
                    <span className="planes__feature-value">
                      {feature.value}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.isPopular ? "primary" : "outline"}
                fullWidth
                className="planes__cta"
              >
                Contratar Ahora
              </Button>
            </div>
          ))}
        </div>

        {/* Información adicional */}
        <div className="planes__info">
          <div className="planes__info-card">
            <h4 className="planes__info-title">
              💡 ¿Necesitas ayuda para elegir?
            </h4>
            <p className="planes__info-text">
              Nuestros asesores están listos para ayudarte a encontrar el plan
              que mejor se ajuste a tus necesidades. Comunícate con nosotros sin
              compromiso.
            </p>
            <Button variant="secondary" className="planes__info-button">
              Hablar con un Asesor
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planes;
