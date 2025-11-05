// Catálogo de ejemplo (editá libremente o cargá desde tu backend)
const PRODUCTS = [
  { id:1, sku:'NITRILO-XS', name:'Guante de examen de nitrilo XS', category:'Guantes', unit:'Caja x100', image:'assets/img/placeholder.svg', tags:['CE','ISO 13485'], featured:true },
  { id:2, sku:'NITRILO-S', name:'Guante de examen de nitrilo S', category:'Guantes', unit:'Caja x100', image:'assets/img/placeholder.svg', tags:['CE','ISO 13485'], featured:true },
  { id:3, sku:'NITRILO-M', name:'Guante de examen de nitrilo M', category:'Guantes', unit:'Caja x100', image:'assets/img/placeholder.svg', tags:['CE','ISO 13485'], featured:true },
  { id:4, sku:'NITRILO-L', name:'Guante de examen de nitrilo L', category:'Guantes', unit:'Caja x100', image:'assets/img/placeholder.svg', tags:['CE','ISO 13485'] },
  { id:5, sku:'KN95-BBZ', name:'Barbijo KN95 5 capas', category:'Protección respiratoria', unit:'Bolsa x20', image:'assets/img/placeholder.svg', tags:['CE'], featured:true },
  { id:6, sku:'JER-3ML', name:'Jeringa 3ml con aguja 23G', category:'Descartables', unit:'Caja x100', image:'assets/img/placeholder.svg', tags:['CE'], featured:false },
  { id:7, sku:'CAM-40GSM', name:'Camisolín descartable 40gsm', category:'Indumentaria', unit:'Paquete x10', image:'assets/img/placeholder.svg', tags:['CE'] },
  { id:8, sku:'GAZ-AS', name:'Gasa hidrófila estéril 10x10', category:'Curación', unit:'Caja x50', image:'assets/img/placeholder.svg', tags:['CE'] },
  { id:9, sku:'VINIL-S', name:'Guante de vinilo S', category:'Guantes', unit:'Caja x100', image:'assets/img/placeholder.svg', tags:['CE'] },
  { id:10, sku:'ALC-70', name:'Alcohol etílico 70%', category:'Antisépticos', unit:'Bidón 5L', image:'assets/img/placeholder.svg', tags:['Uso hospitalario'] },
  { id:11, sku:'TERM-INF', name:'Termómetro infrarrojo', category:'Diagnóstico', unit:'Unidad', image:'assets/img/placeholder.svg', tags:['CE'] },
  { id:12, sku:'OXI-PRB', name:'Oxímetro de pulso', category:'Diagnóstico', unit:'Unidad', image:'assets/img/placeholder.svg', tags:['CE'] }
];

const COMBOS = [
  {
    id:'C-ST',
    name:'Combo Clínica Inicial',
    tier:'Starter',
    desc:'Para consultorios o clínicas pequeñas. Cobertura de básicos.',
    items:[
      {qty:20, name:'Caja Guantes nitrilo (talles surtidos)'},
      {qty:50, name:'Barbijo KN95 5 capas'},
      {qty:10, name:'Camisolín descartable 40gsm'},
      {qty:20, name:'Gasa hidrófila estéril 10x10'},
      {qty:10, name:'Jeringa 3ml con aguja 23G'}
    ],
    note:'Podés cambiar talles y cantidades.'
  },
  {
    id:'C-PRO',
    name:'Combo Clínica Media',
    tier:'Pro',
    desc:'Mayor rotación y stock de respaldo.',
    items:[
      {qty:60, name:'Caja Guantes nitrilo (S/M/L)'},
      {qty:200, name:'Barbijo KN95 5 capas'},
      {qty:40, name:'Camisolín descartable 40gsm'},
      {qty:50, name:'Gasa hidrófila estéril 10x10'},
      {qty:50, name:'Jeringa 3ml con aguja 23G'}
    ],
    note:'Incluye bonificación en logística CABA/AMBA.'
  },
  {
    id:'C-MAX',
    name:'Combo Clínica Full',
    tier:'Enterprise',
    desc:'Pensado para instituciones con alta demanda.',
    items:[
      {qty:120, name:'Caja Guantes nitrilo (S/M/L/XL)'},
      {qty:500, name:'Barbijo KN95 5 capas'},
      {qty:120, name:'Camisolín descartable 40gsm'},
      {qty:150, name:'Gasa hidrófila estéril 10x10'},
      {qty:150, name:'Jeringa 3ml con aguja 23G'}
    ],
    note:'Se puede incluir catálogo adicional (jeringas, gasas, antisépticos).'
  }
];
