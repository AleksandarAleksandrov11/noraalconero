/**
 * Movimiento con el scroll. Sólo se carga si el usuario no pide menos movimiento.
 * Reglas: nada se esconde antes de que este archivo se ejecute; lo que ya está a la vista no se anima;
 * sólo se animan transform, opacity, clip-path y el trazo de los SVG.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = 'power3.out';
const PLUMA = 'power2.inOut';

/** ¿Está ya (o por encima de) la pantalla? Entonces no se esconde. */
function yaVisto(el: Element): boolean {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * 0.92;
}

function trazos(raiz: Element): SVGGeometryElement[] {
  return [...raiz.querySelectorAll<SVGGeometryElement>('path[pathLength="1"], [data-trazo]')];
}

/* ------------------------------------------------------------------ */
/* Portada: el monograma se deshace en una línea al bajar               */
/* ------------------------------------------------------------------ */
function portada() {
  const sec = document.querySelector<HTMLElement>('[data-portada]');
  if (!sec) return;
  const svg = sec.querySelector('[data-monograma]');
  const lineas = svg ? [...svg.querySelectorAll<SVGPathElement>('.monograma__trazo')] : [];
  const hilo = sec.querySelector<SVGPathElement>('[data-hilo-portada]');
  if (!lineas.length) return;

  // Cuando el usuario empieza a bajar, el dibujo inicial termina y el scroll toma el control.
  let tomado = false;
  const tomar = () => {
    if (tomado) return;
    tomado = true;
    svg?.classList.remove('monograma--auto');
    gsap.set(lineas, { strokeDashoffset: 0 });
  };

  if (hilo) gsap.set(hilo, { strokeDasharray: '1 2', strokeDashoffset: 1.01 });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: 'bottom 20%',
      scrub: 0.6,
      onUpdate: (st) => {
        if (st.progress > 0.001) tomar();
      },
    },
  });
  // Cada trazo se recoge hacia su final, en el mismo orden en que se escribió;
  // la cola (pieza 5) es la última y se convierte en el hilo que baja.
  const orden = [0, 1, 2, 3, 6, 7, 5, 4];
  orden.forEach((i, n) => {
    const l = lineas[i];
    if (l) tl.to(l, { strokeDashoffset: -1, duration: 1 }, n * 0.18);
  });
  if (hilo) tl.to(hilo, { strokeDashoffset: 0, duration: 1.2 }, 0.9);
}

/* ------------------------------------------------------------------ */
/* Dividir texto sin romper la lectura en voz alta                       */
/* ------------------------------------------------------------------ */
// En un encabezado vale aria-label. En un párrafo no: allí se ocultan los trozos
// y se añade la frase entera para el lector de pantalla (se va sola con revert()).
function partir(el: HTMLElement, vars: SplitText.Vars) {
  if (/^H[1-6]$/.test(el.tagName)) return SplitText.create(el, { ...vars, aria: 'auto' });
  const frase = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  const split = SplitText.create(el, { ...vars, aria: 'none' });
  [...split.lines, ...split.words, ...split.chars].forEach((n) => n.setAttribute('aria-hidden', 'true'));
  const copia = document.createElement('span');
  copia.className = 'solo-lector';
  copia.textContent = frase;
  el.append(copia);
  return split;
}

/* ------------------------------------------------------------------ */
/* Frase que se tiñe palabra a palabra                                  */
/* ------------------------------------------------------------------ */
function tinta() {
  document.querySelectorAll<HTMLElement>('[data-tinta]').forEach((el) => {
    const split = partir(el, { type: 'words' });
    gsap.fromTo(
      split.words,
      // Sólo opacidad (barato). A 0,5 el gris aún pasa el contraste de texto grande (3:1).
      { opacity: 0.5 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.5 },
      },
    );
  });
}

/* ------------------------------------------------------------------ */
/* Pie: el monograma enorme termina de dibujarse al llegar al final     */
/* ------------------------------------------------------------------ */
function pie() {
  const pieEl = document.querySelector<HTMLElement>('[data-pie]');
  const lineas = pieEl ? [...pieEl.querySelectorAll<SVGPathElement>('.monograma__trazo')] : [];
  if (!pieEl || !lineas.length) return;
  gsap.set(lineas, { strokeDashoffset: (i) => (i < 4 ? 0 : 1.01) });
  gsap.to(lineas.slice(4), {
    strokeDashoffset: 0,
    ease: 'none',
    stagger: 0.25,
    scrollTrigger: { trigger: pieEl, start: 'top 75%', end: 'bottom bottom', scrub: 0.8 },
  });
}

/* ------------------------------------------------------------------ */
/* Revelados genéricos: data-anima="lineas | cortina | raya | barrido | lista | trazos | palabras" */
/* ------------------------------------------------------------------ */
function revelados(movil: boolean) {
  const dur = movil ? 0.75 : 1;

  document.querySelectorAll<HTMLElement>('[data-anima]').forEach((el) => {
    if (yaVisto(el)) return;
    const tipo = el.dataset.anima;
    const st = { trigger: el, start: 'top 86%', once: true };

    switch (tipo) {
      case 'lineas': {
        // Al acabar se deshace la división: así las máscaras no recortan rabos de letras ni signos.
        // Se divide con las fuentes ya cargadas, para que las líneas sean las de verdad.
        void document.fonts.ready.then(() => {
          const split = partir(el, { type: 'lines', mask: 'lines', linesClass: 'sl' });
          gsap.from(split.lines, {
            yPercent: 105,
            duration: dur,
            ease: EASE,
            stagger: 0.09,
            scrollTrigger: st,
            onComplete: () => split.revert(),
          });
        });
        break;
      }
      case 'cortina': {
        const img = el.querySelector('img');
        const tl = gsap.timeline({ scrollTrigger: st });
        tl.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: dur * 1.2, ease: 'power3.inOut' },
        );
        if (img) tl.from(img, { scale: 1.14, duration: dur * 1.6, ease: EASE }, 0);
        break;
      }
      case 'raya': {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: dur * 1.1,
          ease: PLUMA,
          scrollTrigger: st,
        });
        break;
      }
      case 'barrido': {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: dur, ease: 'power3.inOut', scrollTrigger: st },
        );
        break;
      }
      case 'lista': {
        const hijos = [...el.children];
        gsap.from(hijos, {
          opacity: 0,
          x: movil ? 0 : 32,
          y: movil ? 14 : 0,
          duration: dur * 0.8,
          ease: EASE,
          stagger: 0.07,
          scrollTrigger: st,
        });
        break;
      }
      case 'trazos': {
        const ps = trazos(el);
        gsap.set(ps, { strokeDasharray: '1 2', strokeDashoffset: 1.01 });
        gsap.to(ps, { strokeDashoffset: 0, duration: dur * 1.6, ease: PLUMA, stagger: 0.08, scrollTrigger: st });
        break;
      }
      case 'palabras': {
        const split = partir(el, { type: 'words' });
        gsap.from(split.words, { opacity: 0, duration: 0.9, ease: 'power1.out', stagger: 0.035, scrollTrigger: st });
        break;
      }
      case 'subir': {
        gsap.from(el, { opacity: 0, y: 24, duration: dur * 0.8, ease: EASE, scrollTrigger: st });
        break;
      }
    }
  });

  // Filas con raya: la línea de cada fila se traza al entrar.
  document.querySelectorAll<HTMLElement>('[data-filas]').forEach((lista) => {
    const filas = [...lista.querySelectorAll<HTMLElement>('[data-fila]')].filter((f) => !yaVisto(f));
    filas.forEach((f) => {
      const raya = f.querySelector('[data-fila-raya]');
      const texto = f.querySelector('[data-fila-texto]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 90%', once: true } });
      if (raya) tl.from(raya, { scaleX: 0, transformOrigin: 'left center', duration: dur * 1.2, ease: PLUMA });
      if (texto) tl.from(texto, { yPercent: 60, opacity: 0, duration: dur * 0.9, ease: EASE }, 0.1);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Cómo trabajamos: en ordenador se fija y el trazo enciende los pasos */
/* ------------------------------------------------------------------ */
function pasos(movil: boolean) {
  const sec = document.querySelector<HTMLElement>('[data-pasos]');
  if (!sec) return;
  const items = [...sec.querySelectorAll<HTMLElement>('[data-paso]')];

  if (movil) {
    items.forEach((p) => {
      if (yaVisto(p)) return;
      gsap.from(p, {
        opacity: 0,
        y: 18,
        duration: 0.7,
        ease: EASE,
        scrollTrigger: { trigger: p, start: 'top 88%', once: true },
      });
    });
    return;
  }

  const trazo = sec.querySelector<SVGPathElement>('[data-pasos-trazo]');
  if (!trazo || !items.length) return;
  sec.classList.add('is-viva');
  // 0,58 de opacidad: lo apagado sigue pasando el contraste (4,5:1) sobre tinta.
  gsap.set(items, { opacity: (i: number) => (i === 0 ? 1 : 0.58) });
  gsap.set(trazo, { strokeDasharray: '1 2', strokeDashoffset: 1.01 });

  const n = items.length;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 1.6)}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (st) => {
        const t = st.progress * n;
        items.forEach((p, i) => p.classList.toggle('is-hecho', t >= i - 0.02));
      },
      onLeave: () => items.forEach((p) => p.classList.add('is-hecho')),
    },
  });
  tl.to(trazo, { strokeDashoffset: 0, duration: n }, 0);
  items.forEach((p, i) => {
    if (i > 0) tl.to(p, { opacity: 1, duration: 0.35 }, i - 0.2);
  });
  return () => {
    sec.classList.remove('is-viva');
    items.forEach((p) => p.classList.remove('is-hecho'));
  };
}

/* ------------------------------------------------------------------ */
/* Hilos: líneas que recorren una sección al bajar                     */
/* ------------------------------------------------------------------ */
function hilos() {
  document.querySelectorAll<SVGPathElement>('[data-hilo]').forEach((p) => {
    const sec = p.closest('section') ?? p;
    gsap.fromTo(
      p,
      { strokeDasharray: '1 2', strokeDashoffset: 1.01 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
      },
    );
  });
}

export function iniciarMovimiento() {
  const mm = gsap.matchMedia();
  mm.add(
    { movil: '(max-width: 899px)', ordenador: '(min-width: 900px)', reduce: '(prefers-reduced-motion: reduce)' },
    (ctx) => {
      const { movil, reduce } = ctx.conditions as { movil: boolean; ordenador: boolean; reduce: boolean };
      if (reduce) return;
      portada();
      tinta();
      pie();
      hilos();
      revelados(movil);
      const limpiarPasos = pasos(movil);
      document.dispatchEvent(new CustomEvent('movimiento:listo', { detail: { gsap, ScrollTrigger, movil } }));
      return () => limpiarPasos?.();
    },
  );

  // Las fuentes pueden cambiar alturas: recalcular cuando estén.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  // Un filtro que esconde filas mueve todo lo de debajo: recalcular, y lo que ya queda a la vista aparece.
  document.addEventListener('na:refrescar', () => ScrollTrigger.refresh());
}
