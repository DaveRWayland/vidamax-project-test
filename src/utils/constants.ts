import { NavItem, SubNavItem, FAQItem, SiniestroData, Plan } from 'types';

/**
 * Constantes de la aplicación Nuevo Vidamax
 */

// ============================================
// NAVEGACIÓN PRINCIPAL
// ============================================

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', path: '/' },
  { id: 'seguros', label: 'Nuestros Seguros', path: '/seguros' },
  { id: 'ayuda', label: 'Centro de Ayuda', path: '/ayuda' },
  { id: 'polizas', label: 'Pólizas', path: '/polizas' },
];

// ============================================
// SUB-NAVEGACIÓN VIDAMAX
// ============================================

export const SUB_NAV_ITEMS: SubNavItem[] = [
  { id: 'descripcion', label: 'Descripción' },
  { id: 'planes', label: 'Planes' },
  { id: 'siniestro', label: '¿Tienes un siniestro?' },
  { id: 'condiciones', label: 'Condiciones' },
];

// ============================================
// PREGUNTAS FRECUENTES (FAQ)
// ============================================

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿Qué es el seguro Nuevo Vidamax?',
    answer:
      'Nuevo Vidamax es un seguro de vida diseñado para brindar protección financiera a tu familia en caso de fallecimiento. Ofrece cobertura completa y servicios funerarios incluidos, garantizando tranquilidad para ti y tus seres queridos.',
  },
  {
    id: 'faq-2',
    question: '¿Quiénes pueden contratar este seguro?',
    answer:
      'Pueden contratar Nuevo Vidamax personas de entre 18 y 65 años de edad, que residan en México y estén en buen estado de salud. No se requiere examen médico para montos de cobertura estándar.',
  },
  {
    id: 'faq-3',
    question: '¿Cuándo inicia la cobertura?',
    answer:
      'La cobertura inicia 30 días después de tu primer pago, excepto para accidentes que tienen cobertura inmediata desde el primer día. Los servicios funerarios están disponibles desde el inicio de la póliza.',
  },
  {
    id: 'faq-4',
    question: '¿Qué incluye el servicio funerario?',
    answer:
      'El servicio funerario incluye: ataúd, sala de velación, traslado del cuerpo, arreglo floral, cafetería básica, trámites legales y servicios de cremación o inhumación según la preferencia de la familia.',
  },
  {
    id: 'faq-5',
    question: '¿Puedo cambiar mi plan después de contratar?',
    answer:
      'Sí, puedes actualizar tu plan en cualquier momento. El cambio estará sujeto a evaluación y podría requerir información adicional dependiendo del monto de la nueva cobertura.',
  },
  {
    id: 'faq-6',
    question: '¿Cómo cancelo mi póliza?',
    answer:
      'Puedes cancelar tu póliza en cualquier momento sin penalización. Solo necesitas contactarnos con 30 días de anticipación. Ten en cuenta que al cancelar perderás la cobertura y no hay reembolsos de primas pagadas.',
  },
];

// ============================================
// DATOS DE SINIESTROS
// ============================================

export const SINIESTRO_FALLECIMIENTO: SiniestroData = {
  type: 'fallecimiento',
  title: 'Pasos en caso de fallecimiento',
  description: 'Sigue estos pasos para realizar tu reclamación por fallecimiento del asegurado.',
  steps: [
    {
      id: 'step-1',
      title: 'Reporta el siniestro',
      description:
        'Llama a nuestra línea de atención 24/7 al 800-123-4567 o repórtalo en línea. Proporciona el número de póliza y datos del asegurado.',
    },
    {
      id: 'step-2',
      title: 'Reúne los documentos',
      description:
        'Prepara todos los documentos requeridos: acta de defunción, identificación oficial, comprobante de domicilio y póliza.',
    },
    {
      id: 'step-3',
      title: 'Entrega la documentación',
      description:
        'Acude a cualquiera de nuestras sucursales o envía los documentos digitalizados a través de nuestro portal web.',
    },
    {
      id: 'step-4',
      title: 'Recibe tu indemnización',
      description:
        'Una vez aprobada tu reclamación (5-10 días hábiles), recibirás el pago mediante transferencia bancaria o cheque.',
    },
  ],
  documentos: [
    {
      id: 'doc-1',
      nombre: 'Acta de defunción certificada',
      descripcion: 'Original o copia certificada del acta de defunción',
      obligatorio: true,
    },
    {
      id: 'doc-2',
      nombre: 'Identificación oficial',
      descripcion: 'INE, pasaporte o cédula profesional del beneficiario',
      obligatorio: true,
    },
    {
      id: 'doc-3',
      nombre: 'Póliza de seguro',
      descripcion: 'Documento original de la póliza',
      obligatorio: true,
    },
    {
      id: 'doc-4',
      nombre: 'Comprobante de domicilio',
      descripcion: 'No mayor a 3 meses de antigüedad',
      obligatorio: true,
    },
    {
      id: 'doc-5',
      nombre: 'Estado de cuenta bancario',
      descripcion: 'Para realizar el depósito de la indemnización',
      obligatorio: true,
    },
  ],
};

export const SINIESTRO_FUNERARIO: SiniestroData = {
  type: 'funerario',
  title: 'Solicitud de servicio funerario',
  description: 'Activa el servicio funerario incluido en tu póliza siguiendo estos pasos.',
  steps: [
    {
      id: 'step-1',
      title: 'Contacto inmediato',
      description:
        'Llama al 800-123-4567 disponible 24/7. Un coordinador te atenderá de inmediato para iniciar los servicios.',
    },
    {
      id: 'step-2',
      title: 'Coordinación del servicio',
      description:
        'Nuestro equipo coordinará todos los detalles: sala de velación, traslado, ataúd y ceremonias según tus preferencias.',
    },
    {
      id: 'step-3',
      title: 'Documentación',
      description:
        'Presenta la póliza y una identificación oficial. La funeraria se encargará de los trámites legales necesarios.',
    },
    {
      id: 'step-4',
      title: 'Servicio completo',
      description:
        'Disfruta de todos los servicios incluidos sin pagos adicionales. Nuestro equipo te acompañará en todo momento.',
    },
  ],
  documentos: [
    {
      id: 'doc-1',
      nombre: 'Póliza de seguro',
      descripcion: 'Original o copia de la póliza Vidamax',
      obligatorio: true,
    },
    {
      id: 'doc-2',
      nombre: 'Identificación oficial',
      descripcion: 'Del solicitante del servicio',
      obligatorio: true,
    },
    {
      id: 'doc-3',
      nombre: 'Certificado de defunción',
      descripcion: 'Emitido por el médico tratante',
      obligatorio: false,
    },
  ],
};

// ============================================
// PLANES
// ============================================

export const PLANES: Plan[] = [
  {
    id: 'plan-basico',
    name: 'Plan Básico',
    price: 299,
    currency: 'MXN',
    period: 'mensual',
    benefits: [
      { id: 'b1', description: 'Cobertura de $50,000 MXN', included: true },
      { id: 'b2', description: 'Servicio funerario completo', included: true },
      { id: 'b3', description: 'Asistencia legal', included: true },
      { id: 'b4', description: 'Atención 24/7', included: true },
      { id: 'b5', description: 'Muerte accidental doble', included: false },
      { id: 'b6', description: 'Apoyo psicológico', included: false },
    ],
    features: [
      { id: 'f1', label: 'Suma asegurada', value: '$50,000' },
      { id: 'f2', label: 'Edad máxima', value: '65 años' },
    ],
  },
  {
    id: 'plan-premium',
    name: 'Plan Premium',
    price: 599,
    currency: 'MXN',
    period: 'mensual',
    isPopular: true,
    benefits: [
      { id: 'b1', description: 'Cobertura de $150,000 MXN', included: true },
      { id: 'b2', description: 'Servicio funerario premium', included: true },
      { id: 'b3', description: 'Asistencia legal', included: true },
      { id: 'b4', description: 'Atención 24/7', included: true },
      { id: 'b5', description: 'Muerte accidental doble', included: true },
      { id: 'b6', description: 'Apoyo psicológico', included: true },
    ],
    features: [
      { id: 'f1', label: 'Suma asegurada', value: '$150,000' },
      { id: 'f2', label: 'Edad máxima', value: '70 años' },
    ],
  },
  {
    id: 'plan-familiar',
    name: 'Plan Familiar',
    price: 899,
    currency: 'MXN',
    period: 'mensual',
    benefits: [
      { id: 'b1', description: 'Cobertura de $300,000 MXN', included: true },
      {
        id: 'b2',
        description: 'Servicio funerario para toda la familia',
        included: true,
      },
      { id: 'b3', description: 'Asistencia legal extendida', included: true },
      { id: 'b4', description: 'Atención 24/7 personalizada', included: true },
      { id: 'b5', description: 'Muerte accidental triple', included: true },
      { id: 'b6', description: 'Apoyo psicológico familiar', included: true },
    ],
    features: [
      { id: 'f1', label: 'Suma asegurada', value: '$300,000' },
      { id: 'f2', label: 'Edad máxima', value: '75 años' },
    ],
  },
];

// ============================================
// TEXTOS DE DESCRIPCIÓN
// ============================================

export const DESCRIPCION_INTRO = {
  title: 'Nuevo Vidamax: Protección y tranquilidad para tu familia',
  subtitle: 'Tu seguridad y la de tus seres queridos es nuestra prioridad',
  content: `
    Nuevo Vidamax es mucho más que un seguro de vida. Es la promesa de que tu 
    familia estará protegida económicamente cuando más lo necesite. Con coberturas 
    flexibles y servicios funerarios incluidos, te brindamos la tranquilidad que 
    mereces.
    
    Nuestro seguro está diseñado pensando en las necesidades de las familias mexicanas, 
    ofreciendo protección completa con procesos simples y atención personalizada las 
    24 horas del día, los 7 días de la semana.
  `,
};
