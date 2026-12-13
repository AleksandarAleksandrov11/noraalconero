/**
 * Comportamiento común a todas las páginas: cabecera, menú, panel de servicios,
 * barra del móvil, progreso de lectura y detalles pequeños.
 * Las animaciones con GSAP se cargan aparte, cuando el navegador está libre.
 */

const html = document.documentElement;
const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ */
/* Cabecera: se pliega al bajar, se esconde al seguir y vuelve al subir */
/* ------------------------------------------------------------------ */
function iniciarCabecera() {
  if (!cabecera) return;
  const progreso = cabecera.querySelector<HTMLElement>('[data-progreso]');
  let ultimo = window.scrollY;
  let pendiente = false;

  const actualizar = () => {
    pendiente = false;
    const y = window.scrollY;
    const alto = cabecera.offsetHeight;
    cabecera.classList.toggle('is-plegada', y > 12);
    const abierto = cabecera.querySelector('[data-servicios-boton][aria-expanded="true"]');
    const bajando = y > ultimo + 4;
    const subiendo = y < ultimo - 4;
    if (!abierto && bajando && y > alto * 3) cabecera.classList.add('is-oculta');
    else if (subiendo || y <= alto) cabecera.classList.remove('is-oculta');
    ultimo = y;

    if (progreso) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progreso.style.transform = `scaleX(${p})`;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(actualizar);
      }
    },
    { passive: true },
  );
  actualizar();

  // El foco nunca queda tapado: si algo recibe foco con la cabecera escondida, vuelve.
  document.addEventListener('focusin', () => cabecera.classList.remove('is-oculta'));

  // Sobre secciones oscuras, la cabecera se invierte.
  const oscuras = [...document.querySelectorAll<HTMLElement>('[data-tono="oscuro"]')];
  if (oscuras.length && 'IntersectionObserver' in window) {
    const visibles = new Set<Element>();
    let io: IntersectionObserver | null = null;
    const crear = () => {
      io?.disconnect();
      const alto = cabecera.offsetHeight || 80;
      io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) visibles.add(e.target);
            else visibles.delete(e.target);
          }
          cabecera.classList.toggle('is-oscura', visibles.size > 0);
        },
        { rootMargin: `-${Math.round(alto / 2)}px 0px -${Math.max(0, window.innerHeight - alto / 2 - 1)}px 0px` },
      );
      oscuras.forEach((s) => io?.observe(s));
    };
    crear();
    let t: number | undefined;
    window.addEventListener('resize', () => {
      window.clearTimeout(t);
      t = window.setTimeout(crear, 200);
    });
  }
}

/* ------------------------------------------------------------------ */
/* Panel de servicios: ratón, toque y teclado                          */
/* ------------------------------------------------------------------ */
function iniciarPanel() {
  const item = document.querySelector<HTMLElement>('[data-servicios]');
  const boton = item?.querySelector<HTMLButtonElement>('[data-servicios-boton]');
  const panel = item?.querySelector<HTMLElement>('[data-servicios-panel]');
  if (!item || !boton || !panel) return;

  let tAbrir: number | undefined;
  let tCerrar: number | undefined;

  const abrir = () => {
    window.clearTimeout(tCerrar);
    panel.hidden = false;
    boton.setAttribute('aria-expanded', 'true');
  };
  const cerrar = (devolverFoco = false) => {
    window.clearTimeout(tAbrir);
    panel.hidden = true;
    boton.setAttribute('aria-expanded', 'false');
    if (devolverFoco) boton.focus();
  };

  boton.addEventListener('click', () => (panel.hidden ? abrir() : cerrar()));

  const puntero = window.matchMedia('(hover: hover) and (pointer: fine)');
  item.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || !puntero.matches) return;
    window.clearTimeout(tCerrar);
    tAbrir = window.setTimeout(abrir, 120);
  });
  item.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(tAbrir);
    tCerrar = window.setTimeout(() => cerrar(), 260);
  });

  item.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      e.preventDefault();
      cerrar(true);
    }
  });
  item.addEventListener('focusout', (e) => {
    const destino = e.relatedTarget as Node | null;
    if (destino && !item.contains(destino)) cerrar();
  });
  document.addEventListener('click', (e) => {
    if (!panel.hidden && !item.contains(e.target as Node)) cerrar();
  });
}

/* ------------------------------------------------------------------ */
/* Menú del móvil (dialog modal: foco atrapado, Escape y vuelta del foco) */
/* ------------------------------------------------------------------ */
function iniciarMenu() {
  const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
  const abrir = document.querySelector<HTMLButtonElement>('[data-menu-abrir]');
  const cerrarBtn = menu?.querySelector<HTMLButtonElement>('[data-menu-cerrar]');
  if (!menu || !abrir || typeof menu.showModal !== 'function') return;

  abrir.setAttribute('aria-expanded', 'false');
  const cerrar = () => menu.close();

  abrir.addEventListener('click', () => {
    menu.showModal();
    html.classList.add('menu-abierto');
    abrir.setAttribute('aria-expanded', 'true');
  });
  cerrarBtn?.addEventListener('click', cerrar);
  menu.addEventListener('close', () => {
    html.classList.remove('menu-abierto');
    abrir.setAttribute('aria-expanded', 'false');
    abrir.focus();
  });
  // Al elegir un enlace, se cierra (también si es un ancla de la misma página).
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrar));
  // Si se pasa a ordenador con el menú abierto, se cierra.
  window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => {
    if (e.matches && menu.open) cerrar();
  });
}

/* ------------------------------------------------------------------ */
/* Barra inferior del móvil                                            */
/* ------------------------------------------------------------------ */
function iniciarBarra() {
  const barra = document.querySelector<HTMLElement>('[data-barra-movil]');
  if (!barra || !('IntersectionObserver' in window)) return;
  const enlaces = barra.querySelectorAll('a');
  const ocultadores = [
    ...document.querySelectorAll<HTMLElement>('[data-pie], [data-cita], [data-cita-portada], [data-oculta-barra]'),
  ];
  const visibles = new Set<Element>();
  let pasadaPortada = false;

  const pintar = () => {
    const ver = pasadaPortada && visibles.size === 0;
    barra.classList.toggle('is-visible', ver);
    barra.setAttribute('aria-hidden', String(!ver));
    enlaces.forEach((a) => (ver ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
  };

  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) visibles.add(e.target);
      else visibles.delete(e.target);
    }
    pintar();
  });
  ocultadores.forEach((el) => io.observe(el));

  const onScroll = () => {
    const umbral = window.innerHeight * 0.85;
    const antes = pasadaPortada;
    pasadaPortada = window.scrollY > umbral;
    if (antes !== pasadaPortada) pintar();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ------------------------------------------------------------------ */
/* Detalles                                                            */
/* ------------------------------------------------------------------ */
function detalles() {
  // Año siempre al día
  const anio = String(new Date().getFullYear());
  document.querySelectorAll('[data-anio]').forEach((el) => {
    if (el.textContent !== anio) el.textContent = anio;
  });
  // «Cómo llegar» abre Apple Mapas en iPhone y iPad
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) {
    const destino = encodeURIComponent('Calle Velázquez 3, 09500 Medina de Pomar, Burgos');
    document.querySelectorAll<HTMLAnchorElement>('[data-como-llegar]').forEach((a) => {
      a.href = `https://maps.apple.com/?daddr=${destino}&dirflg=d`;
    });
  }
}

iniciarCabecera();
iniciarPanel();
/* ------------------------------------------------------------------ */
/* Botones de copiar (teléfono, correo…)                               */
/* ------------------------------------------------------------------ */
function iniciarCopiar() {
  document.addEventListener('click', async (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-copiar-texto]');
    if (!b) return;
    const texto = b.dataset.copiarTexto ?? '';
    const estado = b.querySelector<HTMLElement>('[data-copiar-estado]');
    let ok = false;
    try {
      await navigator.clipboard.writeText(texto);
      ok = true;
    } catch {
      ok = false;
    }
    if (!estado) return;
    estado.textContent = ok ? 'Copiado' : 'No se pudo copiar';
    estado.setAttribute('role', 'status');
    window.setTimeout(() => (estado.textContent = 'Copiar'), 2200);
  });
}

iniciarMenu();
iniciarBarra();
iniciarCopiar();
detalles();

/* ------------------------------------------------------------------ */
/* Animaciones: se cargan cuando el navegador está libre               */
/* ------------------------------------------------------------------ */
if (!reduce.matches) {
  const cargar = () => import('./movimiento').then((m) => m.iniciarMovimiento());
  // Safari no tiene requestIdleCallback.
  const ric = (window as Window & { requestIdleCallback?: Window['requestIdleCallback'] }).requestIdleCallback;
  if (ric) ric(cargar, { timeout: 1200 });
  else setTimeout(cargar, 200);
}
