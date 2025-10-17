import React from 'react';
import type { SubNavSection } from 'types';
import { SUB_NAV_ITEMS } from '@utils/constants';
import './Subnav.scss';

interface SubnavProps {
  activeSection: SubNavSection;
  onSectionChange: (section: SubNavSection) => void;
}

const Subnav: React.FC<SubnavProps> = ({ activeSection, onSectionChange }) => {
  return (
    <nav className="sub-navigation">
      <div className="sub-navigation__container">
        <div className="sub-navigation__wrapper">
          {SUB_NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`sub-navigation__button ${activeSection === item.id ? 'sub-navigation__button--active' : ''}`}
              onClick={() => onSectionChange(item.id)}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Subnav;
