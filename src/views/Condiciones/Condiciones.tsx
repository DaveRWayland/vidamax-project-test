import React from "react";
import "./Condiciones.scss";

/**
 * Vista de Condiciones del seguro Nuevo Vidamax
 * Muestra términos, condiciones y exclusiones del seguro
 */
const Condiciones: React.FC = () => {
  return (
    <div className="condiciones">
      <div className="condiciones__container">
        <h2 className="condiciones__title">Términos y Condiciones</h2>

        <div className="condiciones__content">
          <section className="condiciones__section">
            <h3 className="condiciones__section-title">1. Cobertura General</h3>
            <p className="condiciones__text">
              El seguro Nuevo Vidamax ofrece protección financiera en caso de
              fallecimiento del asegurado por cualquier causa, después del
              período de espera establecido. La cobertura incluye indemnización
              económica y servicios funerarios completos.
            </p>
          </section>

          <section className="condiciones__section">
            <h3 className="condiciones__section-title">2. Período de Espera</h3>
            <p className="condiciones__text">
              - <strong>Muerte natural:</strong> 30 días desde el primer pago
              <br />- <strong>Muerte accidental:</strong> Sin período de espera
              <br />- <strong>Servicios funerarios:</strong> Disponibles desde
              el día 1
            </p>
          </section>

          <section className="condiciones__section">
            <h3 className="condiciones__section-title">3. Exclusiones</h3>
            <p className="condiciones__text">
              Este seguro no cubre fallecimientos ocasionados por:
            </p>
            <ul className="condiciones__list">
              <li>Suicidio durante los primeros 2 años de vigencia</li>
              <li>Participación en actividades delictivas</li>
              <li>Enfermedades preexistentes no declaradas</li>
              <li>Guerra o actos terroristas</li>
              <li>Deportes extremos sin cobertura adicional</li>
            </ul>
          </section>

          <section className="condiciones__section">
            <h3 className="condiciones__section-title">
              4. Obligaciones del Asegurado
            </h3>
            <ul className="condiciones__list">
              <li>Pagar las primas en tiempo y forma</li>
              <li>Proporcionar información veraz al contratar</li>
              <li>Notificar cambios en el estado de salud</li>
              <li>Mantener actualizada la información de beneficiarios</li>
            </ul>
          </section>

          <section className="condiciones__section">
            <h3 className="condiciones__section-title">
              5. Renovación y Cancelación
            </h3>
            <p className="condiciones__text">
              La póliza se renueva automáticamente cada año. El asegurado puede
              cancelar en cualquier momento con aviso de 30 días. La aseguradora
              se reserva el derecho de no renovar en casos específicos
              establecidos en el contrato.
            </p>
          </section>

          <section className="condiciones__section">
            <h3 className="condiciones__section-title">
              6. Proceso de Reclamación
            </h3>
            <p className="condiciones__text">
              Los beneficiarios deben presentar la documentación completa dentro
              de los 90 días siguientes al fallecimiento. El pago se realizará
              dentro de 10 días hábiles una vez aprobada la reclamación.
            </p>
          </section>

          <div className="condiciones__disclaimer">
            <p className="condiciones__disclaimer-text">
              <strong>Nota importante:</strong> Este documento es un resumen
              informativo. Los términos completos y condiciones legales se
              encuentran en el contrato de póliza. Para más información,
              consulta con nuestros asesores o descarga el documento completo de
              términos y condiciones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Condiciones;
