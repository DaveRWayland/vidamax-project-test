import React from 'react';
import imgFamilia from '@assets/images/familia-deseguros.webp';
import './Banner.scss';

const Banner: React.FC = () => {
  return (
    <section className="banner-hero">
      <div className="banner-hero__container">
        <div className="banner-hero__image">
          <img src={imgFamilia} alt="Familia feliz asegurada con Vidamax" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default Banner;
