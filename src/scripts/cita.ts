/**
 * Formulario de cita: una pregunta cada vez.
 * - Elegir avanza solo (con una pausa mínima para ver lo elegido); los campos de texto, con Intro o botón.
 * - Atrás (botón y navegador) vuelve a la pregunta anterior sin perder nada.
 * - Se recuerda en sessionStorage si se recarga; se borra al abrir WhatsApp o el correo.
 * - /contacto/?tema=herencias entra con la primera respuesta ya elegida.
 * - Nada se envía a ningún servidor: el botón final es un enlace a wa.me con el texto ya escrito.
 */
import {
  carta,
  alias,
  temaPorId,
  esDespido,
  lineas,
  mensaje,
  limpiar,
  PASOS,
  type Respuestas,
  type TemaId,
} from '../data/formulario';
import { despacho, correoHref } from '../config/despacho';

const CLAVE = 'na-cita-v1';
const PAUSA = 280;

const raiz = document.querySelector<HTMLElement>('[data-cita]');
if (raiz) iniciar(raiz);

interface Estado {
  r: Respuestas;
  /** Pasos recorridos, el último es el actual. */
  pila: string[];
}

function iniciar(raiz: HTMLElement) {
  const pasos = new Map<string, HTMLElement>();
  raiz.querySelectorAll<HTMLElement>('[data-paso]').forEach((el) => pasos.set(el.dataset.paso ?? '', el));
  const atras = raiz.querySelector<HTMLButtonElement>('[data-cita-atras]');
  const trazos = [...raiz.querySelectorAll<SVGPathElement>('.cita__progreso .monograma__trazo')];
  const resumen = raiz.querySelector<HTMLElement>('[data-resumen]');
  const privacidad = raiz.querySelector<HTMLInputElement>('[data-privacidad]');
  const errorPriv = raiz.querySelector<HTMLElement>('[data-error-privacidad]');
  const whatsapp = raiz.querySelector<HTMLAnchorElement>('[data-whatsapp]');
  const correo = raiz.querySelector<HTMLAnchorElement>('[data-correo]');
  const copiar = raiz.querySelector<HTMLButtonElement>('[data-copiar]');
  const copiado = raiz.querySelector<HTMLElement>('[data-copiado]');
  const vuelta = raiz.querySelector<HTMLElement>('[data-vuelta]');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');

  let estado: Estado = cargar() ?? { r: {}, pila: ['tema'] };
  /** Por dónde ha salido la persona: así el aviso a la vuelta nombra el sitio correcto. */
  let abiertoFuera: '' | 'whatsapp' | 'correo' = '';
  let ocupado = false;
  /** Entradas del historial creadas en esta visita: «Atrás» sólo usa el del navegador si son nuestras. */
  let empujadas = 0;

  // ?tema= : la primera respuesta (y a veces la segunda) ya elegida.
  const url = new URL(location.href);
  const tema = url.searchParams.get('tema')?.toLowerCase();
  const pre = tema ? alias[tema] : undefined;
  // También si ya estaba elegido pero había vuelto a la primera pregunta: el enlace pide seguir.
  if (pre && (estado.r.tema !== pre.tema || estado.pila.length < 2)) {
    const r = estado.r.tema === pre.tema ? estado.r : { tema: pre.tema };
    estado = { r, pila: ['tema', `detalle-${pre.tema}`] };
    if (pre.detalle) {
      estado.r.detalle = pre.detalle;
      // El texto libre se puede completar; las opciones ya elegidas pasan a la siguiente.
      if (temaPorId(pre.tema)?.opciones) estado.pila.push('carta');
    }
  }
  if (tema) {
    url.searchParams.delete('tema');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }

  /* ---------------- almacenamiento ---------------- */
  function guardar() {
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch {
      /* navegación privada estricta: sin memoria */
    }
  }

  function cargar(): Estado | null {
    try {
      const t = sessionStorage.getItem(CLAVE);
      if (!t) return null;
      const e = JSON.parse(t) as Estado;
      if (!Array.isArray(e.pila) || !e.pila.length || typeof e.r !== 'object') return null;
      e.pila = e.pila.filter((p) => document.querySelector(`[data-paso="${CSS.escape(p)}"]`));
      if (!e.pila.length) e.pila = ['tema'];
      return { r: e.r, pila: e.pila };
    } catch {
      return null;
    }
  }

  function borrar() {
    try {
      sessionStorage.removeItem(CLAVE);
    } catch {
      /* nada */
    }
  }

  /* ---------------- pintar ---------------- */
  const actual = () => estado.pila[estado.pila.length - 1] ?? 'tema';

  function numero(paso: string): number {
    const base = paso.startsWith('detalle') ? 'detalle' : paso === 'fecha' ? 'carta' : paso;
    return Math.max(1, (PASOS as readonly string[]).indexOf(base) + 1);
  }

  function pintarProgreso(paso: string) {
    const k = numero(paso);
    const hasta = Math.round((trazos.length * k) / PASOS.length);
    trazos.forEach((t, i) => t.classList.toggle('is-trazado', i < hasta));
  }

  function pintarElegidas() {
    raiz.querySelectorAll<HTMLButtonElement>('[data-campo][data-valor]').forEach((b) => {
      const campo = b.dataset.campo as keyof Respuestas;
      const v = estado.r[campo];
      b.setAttribute('aria-pressed', String(v === b.dataset.valor));
    });
    // Campos de texto con lo que ya había escrito.
    raiz.querySelectorAll<HTMLFormElement>('[data-campo-texto]').forEach((f) => {
      const campo = f.dataset.campoTexto as keyof Respuestas;
      const input = f.querySelector('input');
      if (!input || document.activeElement === input) return;
      const v = estado.r[campo] ?? '';
      input.value = campo === 'fecha' ? aIso(v) : v;
    });
    raiz.querySelectorAll<HTMLElement>('[data-aviso-despido]').forEach((a) => (a.hidden = !esDespido(estado.r)));
  }

  function pintarResumen() {
    if (!resumen) return;
    resumen.replaceChildren(
      ...lineas(estado.r).map((l) => {
        const div = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = l.etiqueta;
        // El botón ya dice la etiqueta («Tema: …. Cambiar»): así el lector no la lee dos veces.
        dt.setAttribute('aria-hidden', 'true');
        const dd = document.createElement('dd');
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.editar = l.paso === 'detalle' ? `detalle-${estado.r.tema}` : l.paso;
        const e = document.createElement('span');
        e.className = 'r-etiqueta';
        e.textContent = l.etiqueta;
        e.setAttribute('aria-hidden', 'true');
        const v = document.createElement('span');
        v.className = 'r-valor';
        v.textContent = l.valor;
        const c = document.createElement('span');
        c.className = 'r-cambiar';
        c.textContent = 'Cambiar';
        b.setAttribute('aria-label', `${l.etiqueta}: ${l.valor}. Cambiar`);
        b.append(e, v, c);
        dd.append(b);
        div.append(dt, dd);
        return div;
      }),
    );
    actualizarEnlaces();
  }

  /** Hasta marcar la casilla de privacidad, los enlaces no llevan el mensaje: ni con «abrir en otra pestaña» sale nada tuyo. */
  function actualizarEnlaces() {
    const ok = Boolean(privacidad?.checked);
    const texto = mensaje(estado.r);
    if (whatsapp)
      whatsapp.href = ok ? `${despacho.whatsapp.url}?text=${encodeURIComponent(texto)}` : despacho.whatsapp.url;
    if (correo) {
      const asunto = `Cita desde la web${estado.r.nombre ? ` · ${estado.r.nombre}` : ''}`;
      correo.href = ok
        ? `${correoHref}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`
        : correoHref;
    }
    whatsapp?.setAttribute('aria-disabled', String(!ok));
  }

  function mostrar(paso: string, direccion: 1 | -1, enfocar = true) {
    const nuevo = pasos.get(paso) ?? pasos.get('tema');
    if (!nuevo) return;
    const viejo = [...pasos.values()].find((p) => !p.hidden && p !== nuevo);
    pintarElegidas();
    if (paso === 'resumen') pintarResumen();
    pintarProgreso(paso);
    if (atras) atras.hidden = estado.pila.length < 2;

    nuevo.hidden = false;
    if (viejo && !quieto.matches && 'animate' in viejo) {
      const d = 6 * direccion;
      const op = { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };
      viejo.setAttribute('inert', '');
      viejo.animate(
        [
          { transform: 'translateX(0)', opacity: 1 },
          { transform: `translateX(${-d}%)`, opacity: 0 },
        ],
        { ...op, duration: 260, fill: 'forwards' },
      ).onfinish = () => {
        viejo.hidden = true;
        viejo.removeAttribute('inert');
        viejo.getAnimations().forEach((a) => a.cancel());
      };
      nuevo.animate(
        [
          { transform: `translateX(${d}%)`, opacity: 0 },
          { transform: 'translateX(0)', opacity: 1 },
        ],
        { ...op, delay: 90, fill: 'backwards' },
      );
    } else if (viejo) {
      viejo.hidden = true;
    }
    // Esconde cualquier otro que quedara visible.
    pasos.forEach((p) => {
      if (p !== nuevo && p !== viejo) p.hidden = true;
    });

    if (enfocar) {
      const objetivo =
        nuevo.querySelector<HTMLElement>('input:not([type="checkbox"])') ??
        nuevo.querySelector<HTMLElement>('.cita__pregunta');
      requestAnimationFrame(() => {
        objetivo?.focus({ preventScroll: true });
        asegurarVisible(nuevo);
      });
    }
    guardar();
  }

  /** Que la pregunta quede a la vista sin saltos: sólo se mueve si se ha salido de la pantalla. */
  function asegurarVisible(el: HTMLElement) {
    const caja = raiz.getBoundingClientRect();
    const cab = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 96;
    if (caja.top < cab - 8 || caja.top > innerHeight * 0.6) {
      window.scrollTo({ top: scrollY + caja.top - cab, behavior: quieto.matches ? 'auto' : 'smooth' });
    }
    void el;
  }

  function ir(paso: string) {
    estado.pila.push(paso);
    history.pushState({ cita: estado.pila.length }, '');
    empujadas++;
    mostrar(paso, 1);
  }

  function volver() {
    if (estado.pila.length < 2) return;
    if (empujadas > 0) {
      history.back();
    } else {
      estado.pila.pop();
      history.replaceState({ cita: estado.pila.length }, '');
      mostrar(actual(), -1);
    }
  }

  window.addEventListener('popstate', (e) => {
    const n = (e.state as { cita?: number } | null)?.cita ?? 1;
    if (n < estado.pila.length) {
      empujadas = Math.max(0, empujadas - (estado.pila.length - n));
      estado.pila = estado.pila.slice(0, Math.max(1, n));
      mostrar(actual(), -1);
    } else {
      // Adelante del navegador: no sabemos el futuro, nos quedamos donde estamos.
      history.replaceState({ cita: estado.pila.length }, '');
    }
  });

  /** ¿Están todas las respuestas? Entonces, tras cambiar una, se vuelve directo al resumen. */
  function completo(): boolean {
    const r = estado.r;
    const fechaOk = r.carta !== carta.si || typeof r.fecha === 'string';
    return Boolean(r.tema && r.detalle && r.carta && fechaOk && r.modo && r.cuando && r.nombre);
  }

  /** Siguiente paso después de contestar `paso`. */
  function siguiente(paso: string): string {
    const r = estado.r;
    if (paso === 'tema') return `detalle-${r.tema}`;
    if (paso === 'carta' && r.carta === carta.si) return 'fecha';
    if (completo()) return 'resumen';
    if (paso.startsWith('detalle')) return 'carta';
    if (paso === 'carta') return 'modo';
    if (paso === 'fecha') return 'modo';
    if (paso === 'modo') return 'cuando';
    if (paso === 'cuando') return 'nombre';
    return 'resumen';
  }

  /* ---------------- respuestas ---------------- */
  raiz.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-campo][data-valor]');
    if (!b || ocupado) return;
    const campo = b.dataset.campo as 'tema' | 'detalle' | 'carta' | 'modo' | 'cuando';
    const valor = b.dataset.valor ?? '';
    const paso = actual();

    if (campo === 'tema') {
      if (estado.r.tema !== valor) delete estado.r.detalle;
      estado.r.tema = valor as TemaId;
    } else if (campo === 'carta') {
      estado.r.carta = valor;
      if (valor !== carta.si) delete estado.r.fecha;
    } else {
      estado.r[campo] = valor;
    }
    pintarElegidas();
    guardar();
    ocupado = true;
    setTimeout(
      () => {
        ocupado = false;
        ir(siguiente(paso));
      },
      quieto.matches ? 60 : PAUSA,
    );
  });

  raiz.querySelectorAll<HTMLFormElement>('form[data-campo-texto]').forEach((f) => {
    const campo = f.dataset.campoTexto as 'detalle' | 'fecha' | 'nombre';
    const input = f.querySelector('input');
    const error = f.querySelector<HTMLElement>('[data-error]');
    const poner = (msg: string) => {
      if (!input || !error) return;
      error.textContent = msg;
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) input.focus();
    };
    input?.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') poner('');
    });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input) return;
      if (campo === 'fecha') {
        const v = input.value;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) {
          poner('Escribe la fecha que pone, o pulsa «No lo tengo a mano».');
          return;
        }
        estado.r.fecha = aDma(v);
      } else {
        const max = campo === 'nombre' ? 60 : 160;
        const v = limpiar(input.value, max);
        if (!v) {
          poner(
            campo === 'nombre'
              ? 'Escribe tu nombre para saber cómo llamarte.'
              : 'Cuéntanoslo en pocas palabras para seguir.',
          );
          return;
        }
        input.value = v;
        estado.r[campo] = v;
      }
      poner('');
      guardar();
      ir(siguiente(actual()));
    });
  });

  raiz.querySelector('[data-sin-fecha]')?.addEventListener('click', () => {
    estado.r.fecha = '';
    guardar();
    ir(siguiente('fecha'));
  });

  atras?.addEventListener('click', volver);

  /* ---------------- resumen ---------------- */
  resumen?.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-editar]');
    if (b?.dataset.editar) ir(b.dataset.editar);
  });

  privacidad?.addEventListener('change', () => {
    if (privacidad.checked && errorPriv) errorPriv.textContent = '';
    actualizarEnlaces();
  });

  function exigirPrivacidad(e: Event): boolean {
    if (privacidad?.checked) return true;
    e.preventDefault();
    if (errorPriv) errorPriv.textContent = 'Marca la casilla de privacidad para seguir.';
    privacidad?.focus();
    return false;
  }

  function alSalir(por: 'whatsapp' | 'correo') {
    abiertoFuera = por;
    borrar();
  }

  whatsapp?.addEventListener('click', (e) => {
    if (!exigirPrivacidad(e)) return;
    actualizarEnlaces();
    alSalir('whatsapp');
  });

  correo?.addEventListener('click', (e) => {
    if (!exigirPrivacidad(e)) return;
    actualizarEnlaces();
    alSalir('correo');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && abiertoFuera && vuelta) {
      vuelta.textContent =
        abiertoFuera === 'correo'
          ? 'Sólo falta que pulses enviar en tu correo.'
          : 'Sólo falta que pulses enviar en WhatsApp.';
    }
  });

  // Teclado del móvil: al abrirse encoge la zona visible. Si tapa el botón «Seguir»,
  // se baja la página lo justo para que quede encima. Si no lo tapa, nada se mueve.
  const vv = window.visualViewport;
  if (vv) {
    let marco = 0;
    vv.addEventListener('resize', () => {
      cancelAnimationFrame(marco);
      marco = requestAnimationFrame(() => {
        const activo = document.activeElement;
        if (!(activo instanceof HTMLInputElement) || activo.type === 'checkbox' || !raiz.contains(activo)) return;
        const boton = activo.closest('form')?.querySelector<HTMLElement>('.cita__seguir') ?? activo;
        const abajo = boton.getBoundingClientRect().bottom;
        const visible = vv.offsetTop + vv.height;
        if (abajo > visible - 8) window.scrollBy({ top: abajo - visible + 16 });
      });
    });
  }

  copiar?.addEventListener('click', async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(mensaje(estado.r));
      ok = true;
    } catch {
      ok = false;
    }
    if (copiado) {
      copiado.textContent = ok
        ? 'Mensaje copiado. Pégalo donde quieras enviarlo.'
        : 'Este navegador no deja copiar. Usa WhatsApp o el correo.';
    }
  });

  /* ---------------- arranque ---------------- */
  history.replaceState({ cita: estado.pila.length }, '');
  pasos.forEach((p) => (p.hidden = true));
  const inicio = pasos.get(actual()) ?? pasos.get('tema');
  if (inicio) inicio.hidden = false;
  mostrar(actual(), 1, Boolean(tema));
  raiz.classList.add('is-listo');
}

/* ---------------- fechas ---------------- */
function aDma(iso: string): string {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

function aIso(dma: string): string {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dma);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
}
