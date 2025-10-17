import React from 'react';
import Navbar from '@components/Navbar/Navbar';
import Banner from '@components/Banner/Banner';
import SubNavigation from '@components/Subnav/Subnav';
import Descripcion from '@views/Descripcion/Descripcion';
import Planes from '@views/Planes/Planes';
import Siniestro from '@views/Siniestro/Siniestro';
import Condiciones from '@views/Condiciones/Condiciones';
import { useActiveSection } from '@hooks/useActiveSection';
import type { SubNavSection } from 'types';
import './styles/global.scss';

/**
 * Componente principal de la aplicación Nuevo Vidamax
 */
const App: React.FC = () => {
  const { activeSection, setActiveSection } = useActiveSection();

  const renderActiveView = (): React.ReactElement => {
    switch (activeSection) {
      case 'descripcion':
        return <Descripcion />;
      case 'planes':
        return <Planes />;
      case 'siniestro':
        return <Siniestro />;
      case 'condiciones':
        return <Condiciones />;
      default:
        return <Descripcion />;
    }
  };

  return (
    <div className="app">
      {/* Navbar principal */}
      <Navbar />

      {/* Banner hero */}
      <Banner />

      {/* Sub-navegación */}
      <SubNavigation
        activeSection={activeSection}
        onSectionChange={(section: SubNavSection) => setActiveSection(section)}
      />

      {/* Contenido principal */}
      <main className="main-content">{renderActiveView()}</main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="app-footer__container">
          <div className="app-footer__section">
            <h4>Línea de Seguros Azteca</h4>
            <p className="app-footer__phone">📞 55 1720 9854</p>
            <p className="app-footer__text">Disponible las 24 horas - 365 días del año</p>
          </div>

          <div className="app-footer__section">
            <h4>Legales</h4>
            <ul>
              <li>
                <a href="#">Términos y condiciones</a>
              </li>
              <li>
                <a href="#">Aviso de Privacidad</a>
              </li>
              <li>
                <a href="#">CONDUSEF</a>
              </li>
            </ul>
          </div>

          <div className="app-footer__section">
            <h4>Sobre Seguros Azteca</h4>
            <ul>
              <li>
                <a href="#">¿Quiénes somos?</a>
              </li>
              <li>
                <a href="#">Preguntas frecuentes</a>
              </li>
              <li>
                <a href="#">Trabaja con nosotros</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="app-footer__bottom">
          <p>Seguros Azteca 2025 © Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
