/**
 * Spanish messages. This file is the source of truth for message keys:
 * every other locale must provide exactly the same keys (enforced by the type checker).
 */
export const es = {
  'app.name': 'Brain Trainer',
  'app.tagline': 'Entrena tu mente y tu código en sesiones cortas.',

  'a11y.skipToContent': 'Saltar al contenido',

  'nav.label': 'Navegación principal',
  'nav.home': 'Inicio',
  'nav.arithmetic': 'Aritmética',
  'nav.sql': 'SQL',
  'nav.history': 'Historial',

  'language.label': 'Idioma',
  'language.es': 'Español',
  'language.en': 'English',

  'placeholder.comingSoon': 'Próximamente',

  'home.title': 'Inicio',
  'home.description': 'Aquí verás tu racha, la sesión del día y el acceso a cada módulo.',

  'arithmetic.title': 'Aritmética mental',
  'arithmetic.description': 'Retos cronometrados de suma, resta, multiplicación y división.',

  'sql.title': 'SQL',
  'sql.description': 'Ejercicios de SQL que se ejecutan en tu navegador con SQLite.',

  'history.title': 'Historial',
  'history.description': 'Todos tus intentos, con exportación a CSV.',

  'notFound.title': 'Página no encontrada',
  'notFound.description': 'La página que buscas no existe.',
  'notFound.backHome': 'Volver al inicio',
} as const;

export type MessageKey = keyof typeof es;
export type Messages = Record<MessageKey, string>;
