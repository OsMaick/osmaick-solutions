export type ProjectKind = 'stock' | 'api' | 'dashboard' | 'retail' | 'users';

export interface PortfolioProject {
  id: string;
  kind: ProjectKind;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  information: { label: string; value: string }[];
  features: string[];
  repository: string;
  demo: string;
  demoLabel?: string;
}

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: 'stockcontrol',
    kind: 'stock',
    title: 'StockControl',
    subtitle: 'Gestión de inventario',
    description: 'Aplicación web para organizar productos, consultar existencias y registrar entradas y salidas de inventario.',
    technologies: ['PHP', 'Laravel', 'MySQL'],
    information: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Backend', value: 'Laravel / PHP' },
      { label: 'Base de datos', value: 'MySQL' },
    ],
    features: ['Catálogo con búsqueda y edición de productos.', 'Registro de movimientos con historial de entradas y salidas.', 'Indicadores de existencias y alertas de reposición.'],
    repository: 'https://github.com/OsMaick/stock-control',
    demo: 'https://osmaick.github.io/stock-control/',
  },
  {
    id: 'catalog-api',
    kind: 'api',
    title: 'Catalog API',
    subtitle: 'Catálogo de productos y API REST',
    description: 'Catálogo con una API REST para crear, consultar, editar y eliminar productos desde una interfaz adaptable.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL'],
    information: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Backend', value: 'FastAPI / Python' },
      { label: 'Base de datos', value: 'PostgreSQL / SQLite' },
    ],
    features: ['Operaciones de catálogo con validación de datos.', 'Listado paginado y filtros por categoría en la API.', 'Documentación interactiva de los servicios.'],
    repository: 'https://github.com/OsMaick/api-rest-demo',
    demo: 'https://osmaick.github.io/api-rest-demo/',
  },
  {
    id: 'business-dashboard',
    kind: 'dashboard',
    title: 'Business Dashboard',
    subtitle: 'Analítica comercial',
    description: 'Panel interactivo para explorar ingresos, pedidos y distribución de ventas mediante gráficos y filtros.',
    technologies: ['JavaScript', 'React', 'Node.js'],
    information: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Interfaz', value: 'React / JavaScript' },
      { label: 'Backend', value: 'Node.js' },
    ],
    features: ['Indicadores de ingresos, pedidos y ticket medio.', 'Gráficos por mes y distribución por categoría.', 'Filtros por periodo y categoría con datos de demostración.'],
    repository: 'https://github.com/OsMaick/business-dashboard',
    demo: 'https://osmaick.github.io/business-dashboard/',
  },
  {
    id: 'retail-pricing-promotions',
    kind: 'retail',
    title: 'Retail Pricing & Promotions Platform',
    subtitle: 'Gestión comercial de precios y promociones',
    description: 'Plataforma web para administrar productos, precios y promociones comerciales, con acceso seguro mediante sesiones, roles y permisos.',
    technologies: ['Python', 'Flask', 'Next.js', 'React', 'MySQL'],
    information: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Backend', value: 'Flask / Python' },
      { label: 'Frontend', value: 'Next.js / React' },
      { label: 'Base de datos', value: 'MySQL' },
      { label: 'Despliegue', value: 'Render' },
    ],
    features: [
      'Administración de productos y consulta de información comercial.',
      'Gestión de precios finales y promociones.',
      'Control de acceso mediante autenticación, roles y permisos.',
      'Gestión de tiendas y operaciones comerciales.',
    ],
    repository: '',
    demo: 'https://supermercado-frontend-l87o.onrender.com',
    demoLabel: 'Abrir aplicación',
  },
  {
    id: 'user-access-management',
    kind: 'users',
    title: 'User & Access Management Portal',
    subtitle: 'Administración de usuarios, departamentos y cargos',
    description: 'Aplicación web para consultar y gestionar el directorio de usuarios, organizar departamentos y administrar cargos mediante una interfaz adaptable.',
    technologies: ['Angular 20', 'Angular Material', 'Laravel 12', 'PHP 8.2+', 'SQL Server'],
    information: [
      { label: 'Tipo', value: 'Proyecto propio' },
      { label: 'Frontend', value: 'Angular 20 / Angular Material' },
      { label: 'Backend', value: 'Laravel 12 / PHP 8.2+' },
      { label: 'Base de datos', value: 'SQL Server' },
      { label: 'Demo', value: 'Versión estática con datos ficticios locales' },
    ],
    features: [
      'Consulta y administración de usuarios, departamentos y cargos.',
      'Búsqueda, filtros y paginación del directorio.',
      'Creación, edición y eliminación de registros en la demostración.',
      'La demo guarda los cambios en el navegador y no se conecta a la API Laravel ni a SQL Server.',
    ],
    repository: 'https://github.com/OsMaick/Prueba_hitts_Torres',
    demo: 'https://osmaick.github.io/Prueba_hitts_Torres/',
    demoLabel: 'Probar demo interactiva',
  },
];
