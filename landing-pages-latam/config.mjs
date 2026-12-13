export const projects = {
  herreria: {
    name: 'Pack Maestro Herrero', field: 'herrería', kind: 'Proyectos de herrería',
    title: 'Planos de herrería para tu próximo trabajo',
    intro: 'Encuentra planos, medidas y listas de materiales para organizar lo que tu cliente te pide.',
    visual: 'Herrería de taller', color: 'orange',
    categories: 'Portones,Rejas,Barandales,Escaleras,Puertas,Ventanas,Pérgolas,Techos,Mesas de metal,Sillas,Estantes,Camas,Decoración,Juegos infantiles,Estructuras,Protecciones,Carritos,Taller',
    pain: ['Dibujar cada portón o reja desde cero te quita horas.', 'Un error de medida puede costarte perfil, tubo o lámina.', 'Cotizar a tiempo cuesta cuando todavía estás armando el proyecto.'],
    includes: ['Planos de referencia','Medidas de proyecto','Diagramas de fabricación','Listas de materiales','Diseños de taller','Ideas para tu catálogo'],
    workflow: ['Busca el diseño','Revisa el plano','Prepara materiales','Cotiza el trabajo'],
    bonuses: ['Guía de Soldadura para Principiantes','Herrería para No Herreros','Cómo Elegir Perfiles y Materiales','Seguridad y Organización del Taller'],
    pro: 'Herrero PRO', proHeadline: 'Ahora cobra lo que vale tu trabajo.',
    proDetail: 'Calcula material, mano de obra y margen para cada portón, reja o barandal. Prepara tu presupuesto desde el celular.',
    proBenefits: ['Material por proyecto','Costos y margen','Presupuesto para enviar'],
    combo: ['Guía de Precios y Presupuestos para Herreros','Pack Soldadura Paso a Paso','Pack Herrería Decorativa y Forja']
  },
  tapiceria: {
    name: 'Pack Maestro Tapicero', field: 'tapicería', kind: 'Proyectos de tapicería',
    title: 'Moldes y proyectos de tapicería paso a paso',
    intro: 'Consulta medidas, materiales y pasos para preparar el próximo sillón, silla o cabecera de tu taller.',
    visual: 'Telas y moldes', color: 'clay',
    categories: 'Salas,Sillones,Sillas,Cabeceras,Bancos,Pufs,Comedores,Butacas,Sofá cama,Camas,Asientos de auto,Motos,Cojines,Respaldos,Muebles de bar,Exteriores,Restauración,Taller',
    pain: ['Calcular tela y espuma para cada mueble lleva tiempo.', 'Los cortes mal medidos pueden desperdiciar tela.', 'Un modelo nuevo puede ser difícil de cotizar sin una referencia.'],
    includes: ['Proyectos paso a paso','Medidas de referencia','Moldes y cortes','Listas de materiales','Diseños de tapizado','Ideas para renovar muebles'],
    workflow: ['Elige un mueble','Revisa el molde','Prepara tela y espuma','Organiza el tapizado'],
    bonuses: ['Guía de Telas y Espumas','Tapicería para Principiantes','Cómo Cotizar Trabajos de Tapicería','Herramientas y Organización del Taller'],
    pro: 'Tapicero PRO', proHeadline: 'Calcula la tela y cobra lo justo.',
    proDetail: 'Estima cuánta tela y espuma requiere cada mueble, calcula cuánto cobrar y prepara un presupuesto para tu cliente.',
    proBenefits: ['Consumo de tela y espuma','Costos y mano de obra','Presupuesto para enviar'],
    combo: ['Guía de Precios y Presupuestos para Tapiceros','Guía de Telas, Espumas y Materiales','Pack Tapicería Automotriz']
  },
  electricidad: {
    name: 'Pack Maestro Electricista', field: 'electricidad', kind: 'Diagramas eléctricos residenciales',
    title: 'Diagramas eléctricos residenciales para consultar',
    intro: 'Ten a mano diagramas y listas de materiales para estudiar y planear instalaciones residenciales.',
    visual: 'Consulta eléctrica residencial', color: 'yellow',
    categories: 'Instalación de casa,Departamentos,Tableros,Iluminación interior,Iluminación exterior,LED,Tomacorrientes,Interruptores,Conmutadas,Bombas de agua,Motores,Portones eléctricos,Timbres,Cámaras,Ventiladores,Calentadores,Locales,Herramientas',
    pain: ['Preparar cada referencia desde cero te lleva tiempo.', 'Sin una lista clara es fácil comprar de más o de menos.', 'Un trabajo que no has hecho requiere consultar referencias antes de cotizar.'],
    includes: ['Diagramas de referencia','Listas de materiales','Conductores y protecciones','Guías de consulta','Diseños residenciales','Referencias para presupuestar'],
    workflow: ['Busca el circuito','Consulta el diagrama','Revisa materiales','Verifica la norma local'],
    bonuses: ['Guía de Cálculo de Conductores y Protecciones','Electricidad Básica para Principiantes','Cómo Cotizar Instalaciones Eléctricas','Seguridad Eléctrica en el Trabajo'],
    pro: 'Electricista PRO', proHeadline: 'Prepara el presupuesto de tu próxima instalación.',
    proDetail: 'Organiza materiales y costos por punto, circuito o servicio y prepara un presupuesto para tu cliente.',
    proBenefits: ['Cotizador por punto','Lista de materiales','Presupuesto para enviar'],
    combo: ['Guía de Precios y Presupuestos para Electricistas','Guía de Cálculo de Conductores y Protecciones','Pack Iluminación LED y Decorativa'],
    safety: 'Material de consulta. No sustituye la formación ni la certificación profesional. Sigue la normativa eléctrica local.'
  }
};

// Replace only with confirmed links, content and dates before release.
export const release = {
  herreria: {
    photo: 'https://images.unsplash.com/photo-1776159904891-e7b213b8198f?auto=format&fit=crop&w=1120&q=80',
  },
  tapiceria: {},
  electricidad: {}
};
export const steps = {
  'oferta-pro': { item: 'pro', price: '9,90', progress: 90, next: 'pro-especial' },
  'pro-especial': { item: 'pro', price: '4,90', regular: '9,90', progress: 91, next: 'oferta-combo' },
  'oferta-combo': { item: 'combo', price: '7,90', progress: 93, next: 'combo-especial' },
  'combo-especial': { item: 'combo', price: '3,90', regular: '7,90', progress: 95, next: 'gracias' }
};
