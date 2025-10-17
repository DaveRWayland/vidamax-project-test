/**
 * Tipos principales de la aplicación Nuevo Vidamax
 */

// ============================================
// NAVEGACIÓN
// ============================================

export type NavSection = 'inicio' | 'seguros' | 'ayuda' | 'polizas';

export type SubNavSection = 'descripcion' | 'planes' | 'siniestro' | 'condiciones';

export interface NavItem {
  id: NavSection;
  label: string;
  path: string;
}

export interface SubNavItem {
  id: SubNavSection;
  label: string;
  icon?: string;
}

// ============================================
// ACCORDION (FAQ)
// ============================================

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: FAQItem[];
  className?: string;
}

export interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

// ============================================
// SINIESTRO
// ============================================

export type SiniestroType = 'fallecimiento' | 'funerario';

export interface SiniestroStep {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface DocumentoRequerido {
  id: string;
  nombre: string;
  descripcion: string;
  obligatorio: boolean;
}

export interface SiniestroData {
  type: SiniestroType;
  title: string;
  description: string;
  steps: SiniestroStep[];
  documentos: DocumentoRequerido[];
}

// ============================================
// PLANES
// ============================================

export interface PlanBenefit {
  id: string;
  description: string;
  included: boolean;
}

export interface PlanFeature {
  id: string;
  label: string;
  value: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  isPopular?: boolean;
  benefits: PlanBenefit[];
  features: PlanFeature[];
}

// ============================================
// COMPONENTES COMUNES
// ============================================

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface BannerProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  imageAlt: string;
  cta?: {
    text: string;
    onClick: () => void;
  };
}

// ============================================
// LAZY LOADING
// ============================================

export interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  onLoad?: () => void;
  onError?: () => void;
}

// ============================================
// HOOKS
// ============================================

export interface UseActiveSectionReturn {
  activeSection: SubNavSection;
  setActiveSection: (section: SubNavSection) => void;
}

export interface UseAccordionReturn {
  openItems: Set<string>;
  toggle: (id: string) => void;
  isOpen: (id: string) => boolean;
  openAll: () => void;
  closeAll: () => void;
}

// ============================================
// CONTEXTO
// ============================================

export interface AppContextValue {
  activeSubSection: SubNavSection;
  setActiveSubSection: (section: SubNavSection) => void;
  isMobile: boolean;
}

// ============================================
// UTILIDADES
// ============================================

export interface ViewportSize {
  width: number;
  height: number;
}

export interface ScrollPosition {
  x: number;
  y: number;
}
