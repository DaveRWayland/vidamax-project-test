import { useState, useCallback, useEffect } from 'react';
import { SubNavSection, UseActiveSectionReturn } from 'types';

/**
 * Hook personalizado para manejar la sección activa
 * Incluye persistencia en sessionStorage
 */
export const useActiveSection = (initialSection: SubNavSection = 'descripcion'): UseActiveSectionReturn => {
  // Intenta recuperar la sección activa del sessionStorage
  const getInitialSection = (): SubNavSection => {
    if (typeof window === 'undefined') return initialSection;

    try {
      const stored = sessionStorage.getItem('activeSection');
      return (stored as SubNavSection) || initialSection;
    } catch {
      return initialSection;
    }
  };

  const [activeSection, setActiveSectionState] = useState<SubNavSection>(getInitialSection);

  // Wrapper que también actualiza el sessionStorage
  const setActiveSection = useCallback((section: SubNavSection) => {
    setActiveSectionState(section);

    try {
      sessionStorage.setItem('activeSection', section);
    } catch (error) {
      console.warn('No se pudo guardar en sessionStorage:', error);
    }
  }, []);

  // Efecto para scroll al top cuando cambia la sección
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  return {
    activeSection,
    setActiveSection,
  };
};

/**
 * Hook para detectar si estamos en mobile
 */
export const useIsMobile = (breakpoint: number = 768): boolean => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    // Check inicial
    checkIsMobile();

    // Listener con debounce
    let timeoutId: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkIsMobile, 150);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, [breakpoint]);

  return isMobile;
};

/**
 * Hook para manejar el estado de un accordion
 */
export const useAccordion = (multipleOpen: boolean = false) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggle = useCallback(
    (id: string) => {
      setOpenItems(prev => {
        const newSet = new Set(prev);

        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          if (!multipleOpen) {
            newSet.clear();
          }
          newSet.add(id);
        }

        return newSet;
      });
    },
    [multipleOpen]
  );

  const isOpen = useCallback(
    (id: string) => {
      return openItems.has(id);
    },
    [openItems]
  );

  const openAll = useCallback(() => {
    // Este método solo es útil si multipleOpen es true
    if (multipleOpen) {
      // Nota: necesitarías pasar los IDs disponibles
      console.warn('openAll necesita los IDs de los items');
    }
  }, [multipleOpen]);

  const closeAll = useCallback(() => {
    setOpenItems(new Set());
  }, []);

  return {
    openItems,
    toggle,
    isOpen,
    openAll,
    closeAll,
  };
};

/**
 * Hook para lazy loading de imágenes
 */
export const useLazyImage = (src: string) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const img = new Image();

    img.onload = () => {
      setImageSrc(src);
      setIsLoading(false);
    };

    img.onerror = () => {
      setError(true);
      setIsLoading(false);
    };

    img.src = src;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return { imageSrc, isLoading, error };
};
