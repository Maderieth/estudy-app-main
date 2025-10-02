export const COLORS_DEFAULT = 'colors-schedule-default';
export const BLOCK_HEIGHT = 35;
export const THEME_PREFERENCE = 'theme-preference';
export const USER_SESSION = 'user-session';
export const VIBRATION = 'notify-vibration';
export const DB_NAME = 'studyapp-db';

export const COLORS = {
  primary: {
    50: '#f2f7fd',
    100: '#e4edfa',
    200: '#c4daf3',
    300: '#90bae9',
    400: '#5497dc',
    500: '#2e7ac9',
    600: '#1f5faa',
    700: '#1a4c8a',
    800: '#194173',
    900: '#1a3860',
    950: '#112440',
  },
  zinc: {
    '50': '#f5f5f6',
    '100': '#e6e6e7',
    '200': '#cfcfd2',
    '300': '#adadb3',
    '400': '#84848c',
    '500': '#71717a',
    '600': '#5a5a60',
    '700': '#4d4c52',
    '800': '#434347',
    '900': '#3c3b3e',
    '950': '#333235',
  },
  orange: {
    '50': '#fff8ed',
    '100': '#ffeed4',
    '200': '#ffdaa8',
    '300': '#ffbe70',
    '400': '#ff9737',
    '500': '#ff760a',
    '600': '#f05d06',
    '700': '#c74507',
    '800': '#9e360e',
    '900': '#7f2f0f',
    '950': '#451505',
  },
  'Persian-Green': {
    '50': '#effefb',
    '100': '#c7fff3',
    '200': '#90ffe9',
    '300': '#50f8db',
    '400': '#1de4c8',
    '500': '#04c8b0',
    '600': '#00a191',
    '700': '#058074',
    '800': '#09665f',
    '900': '#0d544e',
    '950': '#003331',
  },
  'Skeptic': {
    '50': '#f3faf8',
    '100': '#d6f1e8',
    '200': '#ade2d2',
    '300': '#7cccb7',
    '400': '#51b099',
    '500': '#379580',
    '600': '#2a7767',
    '700': '#256054',
    '800': '#214e46',
    '900': '#20413b',
    '950': '#0d2622',
  },
  'Link-water': {
    '50': '#f2f5fb',
    '100': '#e7ecf8',
    '200': '#d4ddf1',
    '300': '#bac6e7',
    '400': '#9da8dc',
    '500': '#858dcf',
    '600': '#6c6ebf',
    '700': '#5b5ca7',
    '800': '#4c4e87',
    '900': '#42456d',
    '950': '#262640',
  },
  'amour': {
    '50': '#fbf4f7',
    '100': '#f7ecf1',
    '200': '#f1d9e4',
    '300': '#e7bacd',
    '400': '#d78fad',
    '500': '#c76d90',
    '600': '#b25072',
    '700': '#993d59',
    '800': '#7f354b',
    '900': '#6b3042',
    '950': '#401723',
  },
  'mabel': {
    '50': '#eefafd',
    '100': '#d4f0f9',
    '200': '#afe3f2',
    '300': '#78cde8',
    '400': '#3aaed6',
    '500': '#1e91bc',
    '600': '#1c759e',
    '700': '#1d5e81',
    '800': '#204f6a',
    '900': '#1f435a',
    '950': '#0f2a3d',
  },
  'selago': {
    '50': '#f7f7fb',
    '100': '#f1f0f7',
    '200': '#e4e4f0',
    '300': '#cfcfe3',
    '400': '#b5b2d3',
    '500': '#9994c0',
    '600': '#837aad',
    '700': '#71679a',
    '800': '#5f5681',
    '900': '#4e486a',
    '950': '#322e47',
  },
  'quarter': {
    '50': '#f9f6ed',
    '100': '#f0e8d1',
    '200': '#f7f2e4',
    '300': '#d3b071',
    '400': '#c5944a',
    '500': '#c08840',
    '600': '#9c6532',
    '700': '#7e4c2a',
    '800': '#6a3e29',
    '900': '#5b3628',
    '950': '#341c14',
  },
  'pippin': {
    '50': '#fdf4f3',
    '100': '#fbe7e5',
    '200': '#f9d3cf',
    '300': '#f3b4ae',
    '400': '#eb887e',
    '500': '#de6155',
    '600': '#ca4538',
    '700': '#a9372c',
    '800': '#8c3128',
    '900': '#752e27',
    '950': '#3f1410',
  },
  'red': {
    '50': '#fdf3f3',
    '100': '#fbe5e5',
    '200': '#f9cfcf',
    '300': '#f3aeae',
    '400': '#eb7e7e',
    '500': '#db4444',
    '600': '#ca3838',
    '700': '#aa2b2b',
    '800': '#8d2727',
    '900': '#752727',
    '950': '#3f1010',
  },
}

export const TITLE = {
  /**
   * @param 32
   */
  '6xl': 32,
  /**
   * @param 30
   */
  '5xl': 30,
  /**
   * @param 28
   */
  '4xl': 28,
  /**
   * @param 26
   */
  '3xl': 26,
  /**
   * @param 24
   */
  '2xl': 24,
  /**
   * @param 24
   */
  '1.5xl': 22,
  /**
   * @param 20
   */
  'xl': 20,
  /**
   * @param 18
   */
  'lg': 18,
  /**
   * @param 17
   */
  'md-1/2': 17,
  /**
   * @param 16
   */
  'md': 16,
  /**
   * @param 15
   */
  'sm-0.5': 15,
  /**
   * @param 14
   */
  'sm': 14,
  /**
   * @param 13
   */
  'xs-0.5': 13,
  /**
   * @param 12
   */
  'xs': 12
}

export const COLOR_NAMES: (keyof typeof COLORS)[] = [
  'primary',
  'zinc',
  'orange',
  'Persian-Green',
  'Skeptic',
  'Link-water',
  'amour',
  'mabel',
  'selago',
  'quarter',
  'pippin',
];

export const dias = [
  { value: '1', label: 'Lunes' },
  { value: '2', label: 'Martes' },
  { value: '3', label: 'Miercoles' },
  { value: '4', label: 'Jueves' },
  { value: '5', label: 'Viernes' },
]

export const TitleStep = (txt: string | undefined) => {
  switch(txt) {
    case 'calendar-month-view':
      return 'Tu calendario mensual';
    case 'calendar-swipe-navigation':
      return 'Desliza para explorar'
    case 'calendar-day-quick-view':
      return 'Resumen rápido del día'
    case 'schedule-add':
      return 'Registrar materias'
    case 'schedule-list':
      return 'Materias del día'
    case 'course-slot':
      return 'Detalle de materia'
    case 'reminder-list':
      return 'Gestión de recordatorios'
    case 'summary-activity':
      return 'Resumen de actividades'
    case 'details-status-activity':
      return 'Filtrar por estado'
    case 'add-activity':
      return 'Agregar actividad'
    case 'filter-activity':
      return 'Buscar actividad'
    case 'list-courses':
      return 'Filtrar por asignatura'
    case 'list-activity':
      return 'Todas las actividades'
    case 'activity-slot':
      return 'Editar o eliminar actividad'
    default:
      return '';
  }
}

export const categoriasCarreras = [
  { value: 'salud', label: 'Salud' },
  { value: 'economia_negocios', label: 'Economía y Negocios' },
  { value: 'tecnologia', label: 'Tecnología / Informática' },
  { value: 'derecho', label: 'Derecho y Ciencias Jurídicas' },
  { value: 'educacion', label: 'Educación' },
  { value: 'ingenieria', label: 'Ingeniería y Arquitectura' },
  { value: 'ciencias_basicas', label: 'Ciencias Básicas' },
  { value: 'sociales_humanidades', label: 'Ciencias Sociales y Humanidades' },
  { value: 'turismo', label: 'Turismo y Gastronomía' },
  { value: 'arte_diseno', label: 'Arte y Diseño' }
];

export type categoryIcon = 'salud' | 'economia_negocios' | 'tecnologia' | 'derecho' | 'educacion' | 'ingenieria' | 'ciencias_basicas' | 'sociales_humanidades' | 'turismo' | 'arte_diseno';

export const tiposEspaciosUniversitarios = [
  { value: 'aula', label: 'Aula' },
  { value: 'laboratorio', label: 'Laboratorio' },
  { value: 'biblioteca', label: 'Biblioteca' },
  { value: 'taller', label: 'Taller' }
];

export const StatusActivity = [
  { value: 'pending', label: 'Pendiente' },
  { value: 'missed', label: 'Incumplida' },
  { value: 'complete', label: 'Completada' },
]

export type Status = 'pending' | 'missed' | 'complete';

export const TypeActivity = [
  { value: 'homework', label: 'Tarea' },
  { value: 'exam', label: 'Examen' },
  { value: 'project', label: 'Proyecto' },
  { value: 'presentation', label: 'Presentación' },
  { value: 'other', label: 'Otra' },
]

export const reminderOptions = [
  { label: "5 minutos antes", value: '5' },
  { label: "10 minutos antes", value: '10' },
  { label: "15 minutos antes", value: '15' },
  { label: "30 minutos antes", value: '30' },
  { label: "1 hora antes", value: '60' },
];