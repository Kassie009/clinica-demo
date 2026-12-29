// Datos ficticios de la demo "Clínica Dental Demo" — San Luis Río Colorado
// Regla de demo de Onvexa: datos coherentes pero ficticios, marcados como demostrativos.

export const CLINIC = {
  name: { es: 'Clínica Dental Demo', en: 'Demo Dental Clinic' },
  city: 'San Luis Río Colorado, Sonora',
  address: 'Av. Malecón 1201, Col. Centro, San Luis Río Colorado, Son.',
  phone: '+52 653 145 9903',
  whatsapp: '526531459903', // número de WhatsApp de la clínica (enlace wa.me)
  email: 'contacto@clinicadentaldemo.mx',
  hours: [
    { day: { es: 'Lunes a Viernes', en: 'Monday to Friday' }, time: { es: '9:00 – 18:00 h', en: '9:00 AM – 6:00 PM' } },
    { day: { es: 'Sábado', en: 'Saturday' }, time: { es: '9:00 – 14:00 h', en: '9:00 AM – 2:00 PM' } },
    { day: { es: 'Domingo', en: 'Sunday' }, time: { es: 'Cerrado', en: 'Closed' } },
  ],
  mapEmbed:
    'https://maps.google.com/maps?q=San%20Luis%20R%C3%ADo%20Colorado%2C%20Sonora%2C%20M%C3%A9xico&z=14&output=embed',
}

// La duración es obligatoria: de ella se calculan los huecos disponibles (CU-06)
export const SERVICES = [
  {
    id: 'consulta',
    es: 'Consulta General',
    en: 'General Checkup',
    duration: 30,
    from: 350,
    color: '#3b82f6',
    icon: 'tooth',
    desc: {
      es: 'Revisión completa de boca, diagnóstico y plan de tratamiento.',
      en: 'Full mouth checkup, diagnosis and treatment plan.',
    },
    includes: {
      es: ['Revisión y diagnóstico', 'Plan de tratamiento', 'Radiografía de valsado si se requiere'],
      en: ['Checkup and diagnosis', 'Treatment plan', 'Bitewing X-ray if needed'],
    },
  },
  {
    id: 'limpieza',
    es: 'Limpieza Dental',
    en: 'Dental Cleaning',
    duration: 45,
    from: 650,
    color: '#22c55e',
    icon: 'brush',
    desc: {
      es: 'Eliminación de placa y sarro, pulido y aplicación de flúor.',
      en: 'Plaque and tartar removal, polishing and fluoride application.',
    },
    includes: {
      es: ['Ultrasonido', 'Pulido dental', 'Aplicación de flúor'],
      en: ['Ultrasonic scaling', 'Tooth polishing', 'Fluoride application'],
    },
  },
  {
    id: 'ortodoncia',
    es: 'Ortodoncia',
    en: 'Orthodontics',
    duration: 60,
    from: 8500,
    color: '#a855f7',
    icon: 'braces',
    desc: {
      es: 'Valoración y colocación de brackets; ajustes mensuales desde $850.',
      en: 'Braces evaluation and placement; monthly adjustments from $850.',
    },
    includes: {
      es: ['Valoración ortodóntica', 'Colocación de brackets', 'Seguimiento mensual'],
      en: ['Orthodontic evaluation', 'Braces placement', 'Monthly follow-up'],
    },
  },
  {
    id: 'blanqueamiento',
    es: 'Blanqueamiento',
    en: 'Teeth Whitening',
    duration: 60,
    from: 2800,
    color: '#f59e0b',
    icon: 'sparkle',
    desc: {
      es: 'Blanqueamiento en consultorio en una sola sesión.',
      en: 'In-office whitening in a single session.',
    },
    includes: {
      es: ['Limpieza previa', 'Sesión con lámpara LED', 'Kit de cuidado en casa'],
      en: ['Prior cleaning', 'LED lamp session', 'Home care kit'],
    },
  },
  {
    id: 'resinas',
    es: 'Resinas',
    en: 'Fillings',
    duration: 45,
    from: 600,
    color: '#06b6d4',
    icon: 'drop',
    desc: {
      es: 'Restauración estética de caries con resina del color del diente.',
      en: 'Tooth-colored aesthetic restoration for cavities.',
    },
    includes: {
      es: ['Resina del color del diente', 'Una sola sesión', 'Ajuste de mordida incluido'],
      en: ['Tooth-colored resin', 'Single session', 'Bite adjustment included'],
    },
  },
  {
    id: 'extraccion',
    es: 'Extracción Simple',
    en: 'Simple Extraction',
    duration: 45,
    from: 800,
    color: '#f43f5e',
    icon: 'pull',
    desc: {
      es: 'Retiro de piezas comprometidas con anestesia local.',
      en: 'Removal of compromised teeth under local anesthesia.',
    },
    includes: {
      es: ['Anestesia local', 'Instrucciones de cuidado', 'Control posterior'],
      en: ['Local anesthesia', 'Aftercare instructions', 'Follow-up check'],
    },
  },
  {
    id: 'endodoncia',
    es: 'Endodoncia',
    en: 'Root Canal',
    duration: 90,
    from: 3500,
    color: '#14b8a6',
    icon: 'nerve',
    desc: {
      es: 'Tratamiento de conducto para salvar el diente natural.',
      en: 'Canal treatment to save the natural tooth.',
    },
    includes: {
      es: ['Sesiones según el caso', 'Radiografía periapical', 'Sellado del conducto'],
      en: ['Sessions as needed', 'Periapical X-ray', 'Canal sealing'],
    },
  },
  {
    id: 'urgencias',
    es: 'Urgencias Dentales',
    en: 'Dental Emergencies',
    duration: 30,
    from: 450,
    color: '#ef4444',
    icon: 'siren',
    desc: {
      es: 'Atención inmediata de dolor, traumatismo o infección.',
      en: 'Immediate care for pain, trauma or infection.',
    },
    includes: {
      es: ['Cupo el mismo día', 'Control del dolor', 'Plan de seguimiento'],
      en: ['Same-day slot', 'Pain management', 'Follow-up plan'],
    },
  },
]

export const DOCTORS = [
  {
    id: 'dra-rivas',
    name: 'Dra. María Fernanda Rivas',
    specialty: { es: 'Odontología general', en: 'General dentistry' },
    bio: {
      es: 'Egresada de la UNISON con 8 años en consulta privada. Especialista en odontopediatría y atención a pacientes de la región de Yuma.',
      en: 'UNISON graduate with 8 years in private practice. Focused on pediatric dentistry and care for patients from the Yuma area.',
    },
    photo: '/dra.jpg',
  },
  {
    id: 'dr-molina',
    name: 'Dr. Andrés Molina',
    specialty: { es: 'Ortodoncia', en: 'Orthodontics' },
    bio: {
      es: 'Certificado en ortodoncia correctiva con 6 años de práctica. Brackets metálicos, estéticos y alineadores, con seguimiento mensual.',
      en: 'Certified in corrective orthodontics with 6 years of practice. Metal and ceramic braces, plus clear aligners, with monthly follow-up.',
    },
    photo: '/dr.jpg',
  },
]

// Personal de recepción (solo para la demo del tablero)
export const STAFF = [
  {
    id: 'ana-recepcion',
    name: 'Ana Ruiz',
    role: { es: 'Recepción', en: 'Front desk' },
    bio: {
      es: 'Coordina agenda, confirmaciones por WhatsApp y la bienvenida de pacientes de primera vez.',
      en: 'Coordinates the schedule, WhatsApp confirmations and first-time patient welcome.',
    },
    photo: '/dra.jpg',
  },
]

export const REVIEWS = [
  {
    name: 'Laura M.',
    origin: { es: 'Yuma, AZ', en: 'Yuma, AZ' },
    stars: 5,
    text: {
      es: 'Agendé desde Yuma por la página, me confirmaron por WhatsApp y no tuve que esperar nada al llegar. Muy atentos.',
      en: 'I booked from Yuma on the website, they confirmed by WhatsApp and I did not have to wait at all. Very attentive.',
    },
  },
  {
    name: 'Jorge A.',
    origin: { es: 'San Luis Río Colorado', en: 'San Luis Río Colorado' },
    stars: 5,
    text: {
      es: 'Me hicieron la limpieza y el blanqueamiento en la misma visita. Precios claros desde la página.',
      en: 'They did my cleaning and whitening in the same visit. Clear prices right on the website.',
    },
  },
  {
    name: 'Kimberly S.',
    origin: { es: 'Somerton, AZ', en: 'Somerton, AZ' },
    stars: 4,
    text: {
      es: 'La doctora me explicó el plan de tratamiento paso a paso. La clínica está muy limpia y cerca de la frontera.',
      en: 'The dentist explained the treatment plan step by step. The clinic is very clean and close to the border.',
    },
  },
]

export const INSURANCES = [
  { es: 'Aseguradora del Mar de Cortés', en: 'Mar de Cortés Insurance' },
  { es: 'Grupo Nacional de Salud', en: 'National Health Group' },
  { es: 'Seguros Frontera', en: 'Frontera Insurance' },
  { es: 'Yuma Dental Plan', en: 'Yuma Dental Plan' },
]

export const PAYMENT_METHODS = [
  { es: 'Efectivo', en: 'Cash' },
  { es: 'Tarjeta de débito y crédito', en: 'Debit and credit card' },
  { es: 'Transferencia (SPEI)', en: 'Bank transfer (SPEI)' },
  { es: 'Pagos mensuales en ortodoncia', en: 'Monthly payments for orthodontics' },
]

// Motivo de la cita: opciones predefinidas, nunca texto libre (RF-CL-10)
export const REASONS = {
  es: ['Primera vez', 'Dolor o urgencia', 'Seguimiento de tratamiento', 'Limpieza de rutina', 'Otro'],
  en: ['First visit', 'Pain or emergency', 'Treatment follow-up', 'Routine cleaning', 'Other'],
}

// Horario de la agenda (base del cálculo de huecos). Minutos desde medianoche.
export const SCHEDULE = {
  // 0 = domingo … 6 = sábado
  0: [], // Domingo cerrado
  1: [[540, 840], [900, 1080]],
  2: [[540, 840], [900, 1080]],
  3: [[540, 840], [900, 1080]],
  4: [[540, 840], [900, 1080]],
  5: [[540, 840], [900, 1080]],
  6: [[540, 840]], // Sábado: 9-14
}

export const DEMO_ACCOUNTS = {
  // Dueño/a: ve todo el negocio (agenda completa, reportes, configuración)
  doctor: { email: 'doctor@demo.mx', password: 'demo123', role: 'doctor', name: 'Dra. Fernanda' },
  // Doctor con cuenta propia: solo ve su agenda y sus pacientes
  doctor2: { email: 'molina@demo.mx', password: 'demo123', role: 'doctor', name: 'Dr. Molina', doctorId: 'dr-molina' },
  recepcion: { email: 'recepcion@demo.mx', password: 'demo123', role: 'recepcion', name: 'Ana, recepción' },
}
