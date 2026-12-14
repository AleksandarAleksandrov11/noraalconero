/**
 * Analítica con consentimiento. Vercel Web Analytics sólo se carga si la persona pulsa «Aceptar».
 * La elección vive en localStorage (na-analitica = 'si' | 'no'). Sin elección, se enseña el aviso.
 * El script de Vercel se sirve desde el propio dominio (/_vercel/insights/), así que la política de
 * seguridad no cambia. En local (localhost) no se carga: allí no existe y daría un error en consola.
 */
export const CLAVE_ANALITICA = 'na-analitica';
export type Eleccion = 'si' | 'no';

export function leerEleccion(): Eleccion | null {
  try {
    const v = localStorage.getItem(CLAVE_ANALITICA);
    return v === 'si' || v === 'no' ? v : null;
  } catch {
    return null;
  }
}

function enLocal(): boolean {
  return ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
}

let cargada = false;
async function cargar() {
  if (cargada || enLocal()) return;
  cargada = true;
  const { inject } = await import('@vercel/analytics');
  inject({
    mode: 'production',
    // Sin la parte de después de «?»: no hace falta para contar visitas.
    beforeSend: (evento) => ({ ...evento, url: evento.url.split('?')[0] ?? evento.url }),
  });
}

export function guardarEleccion(v: Eleccion) {
  try {
    localStorage.setItem(CLAVE_ANALITICA, v);
  } catch {
    /* sin almacenamiento: vale sólo para esta visita */
  }
  document.dispatchEvent(new CustomEvent('analitica:cambio', { detail: v }));
  if (v === 'si') void cargar();
  // Si rechaza después de haber aceptado, el script ya cargado se va al recargar la página.
}

export function iniciarAnalitica() {
  const eleccion = leerEleccion();
  if (eleccion === 'si') void cargar();

  const aviso = document.querySelector<HTMLElement>('[data-aviso-cookies]');
  if (!aviso) return;
  if (eleccion === null) aviso.hidden = false;
  aviso.querySelectorAll<HTMLButtonElement>('[data-analitica]').forEach((b) => {
    b.addEventListener('click', () => {
      guardarEleccion(b.dataset.analitica === 'si' ? 'si' : 'no');
      const tenia = aviso.contains(document.activeElement);
      aviso.hidden = true;
      if (tenia) document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
    });
  });
}
