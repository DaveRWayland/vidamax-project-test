import React, { useState } from 'react';
import { AccordionProps, AccordionItemProps } from '../../types';
import './Accordion.scss';

/**
 * Componente individual de Accordion Item
 */
const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onToggle }) => {
  return (
    <div className={`accordion-item ${isOpen ? 'accordion-item--open' : ''}`}>
      <button
        className="accordion-item__header"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${item.id}`}
      >
        <span className="accordion-item__question">{item.question}</span>
        <span className="accordion-item__icon" aria-hidden="true">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      <div
        id={`accordion-content-${item.id}`}
        className="accordion-item__content"
        role="region"
        aria-labelledby={`accordion-header-${item.id}`}
      >
        <div className="accordion-item__answer">{item.answer}</div>
      </div>
    </div>
  );
};

/**
 * Componente Accordion principal para preguntas frecuentes
 * Soporta múltiples items abiertos simultáneamente
 */
const Accordion: React.FC<AccordionProps> = ({ items, className = '' }) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const isOpen = (id: string) => openItems.has(id);

  return (
    <div className={`accordion ${className}`}>
      {items.map(item => (
        <AccordionItem key={item.id} item={item} isOpen={isOpen(item.id)} onToggle={() => toggleItem(item.id)} />
      ))}
    </div>
  );
};

export default Accordion;
