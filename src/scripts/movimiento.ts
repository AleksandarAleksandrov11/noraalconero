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
/* Revelar un trazo de un extremo a otro                                */
/* ------------------------------------------------------------------ */
// Los trazos finos usan vector-effect: non-scaling-stroke, y con eso el trazo discontinuo
// (stroke-dasharray + pathLength) no se dibuja poco a poco: sale entero o a medias.
// Por eso los trazos largos se descubren con clip-path, que avanza exacto con el scroll.
type Eje = 'x' | 'y';
function recorte(eje: Eje, p: number): string {
  if (eje === 'x') return `inset(-50% ${(1 - p) * 104 - 2}% -50% -2%)`;
  // En vertical deja margen abajo: el trazo puede acabar en una curva que sale de su caja.
  return `inset(-2% -50% ${(1 - p) * 115 - 15}% -50%)`;
}
function eje(el: Element): Eje {
  const r = el.getBoundingClientRect();
  return r.width >= r.height ? 'x' : 'y';
}
function revelar(el: Element, vars: gsap.TweenVars, ejeFijo?: Eje): gsap.core.Tween {
  const e = ejeFijo ?? eje(el);
  const o = { p: 0 };
  gsap.set(el, { clipPath: recorte(e, 0) });
  return gsap.to(o, {
    p: 1,
    ...vars,
    onUpdate: () => gsap.set(el, { clipPath: recorte(e, o.p) }),
    onComplete: () => gsap.set(el, { clipPath: 'none' }),
  });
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
        if (el instanceof SVGSVGElement && el.classList.contains('hilo')) {
          revelar(el, { duration: dur * 1.6, ease: PLUMA, scrollTrigger: st });
          break;
        }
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
  const svgTrazo = trazo.ownerSVGElement!;
  gsap.set(svgTrazo, { clipPath: recorte('x', 0) });
  const avance = { p: 0 };

  const n = items.length;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onLeave: () => items.forEach((p) => p.classList.add('is-hecho')),
    },
  });
  // El trazo cruza cada punto en 0, 25, 50 y 75 % del ancho: cada paso se enciende justo
  // cuando la línea llega a él, y al final la línea sigue hasta el borde, como la cola del monograma.
  tl.to(
    avance,
    {
      p: 1,
      duration: 1,
      onUpdate: () => {
        gsap.set(svgTrazo, { clipPath: recorte('x', avance.p) });
        const visto = avance.p * 104 - 2; // % del ancho ya dibujado (como en recorte)
        items.forEach((p, i) => p.classList.toggle('is-hecho', visto >= (100 * i) / n - 0.5));
      },
    },
    0,
  );
  items.forEach((p, i) => {
    if (i > 0) tl.to(p, { opacity: 1, duration: 0.06 }, ((100 * i) / n + 2) / 104 - 0.03);
  });
  tl.to({}, { duration: 0.12 });
  return () => {
    gsap.set(svgTrazo, { clipPath: 'none' });
    sec.classList.remove('is-viva');
    items.forEach((p) => p.classList.remove('is-hecho'));
  };
}

/* ------------------------------------------------------------------ */
/* Hilos: líneas que recorren una sección al bajar                     */
/* ------------------------------------------------------------------ */
function hilos() {
  document.querySelectorAll<SVGPathElement>('[data-hilo]').forEach((p) => {
    const svg = p.ownerSVGElement;
    if (!svg) return;
    // La punta del trazo va siempre a la misma altura de la pantalla (60 %): baja al ritmo del scroll.
    revelar(
      svg,
      { ease: 'none', scrollTrigger: { trigger: svg, start: 'top 60%', end: 'bottom 60%', scrub: 0.3 } },
      'y',
    );
  });
}

/* ------------------------------------------------------------------ */
/* Camino de Nora: cada lugar se enciende cuando el trazo llega a él   */
/* ------------------------------------------------------------------ */
function camino() {
  const sec = document.querySelector<HTMLElement>('[data-camino]');
  if (!sec) return;
  const momentos = [...sec.querySelectorAll<HTMLElement>('.cam__momento')];
  sec.classList.add('is-vivo');
  momentos.forEach((m) => {
    const punto = m.querySelector('[data-camino-punto]');
    ScrollTrigger.create({
      trigger: punto ?? m,
      start: 'center 60%',
      onEnter: () => m.classList.add('is-llegado'),
      onLeaveBack: () => m.classList.remove('is-llegado'),
    });
  });
  return () => {
    sec.classList.remove('is-vivo');
    momentos.forEach((m) => m.classList.remove('is-llegado'));
  };
}

/**
 * Pasos de cada servicio: la línea va de punto a punto y se rellena con el scroll.
 * Cada tramo dura lo que mide, así la punta avanza a la misma velocidad que la página.
 * Los puntos se llenan cuando la línea llega a ellos.
 */
function pasosServicio() {
  const listas = [...document.querySelectorAll<HTMLElement>('[data-pasos-servicio]')];
  const limpiezas = listas.map((lista) => {
    const pasosLi = [...lista.querySelectorAll<HTMLElement>('[data-paso]')];
    const tramos = [...lista.querySelectorAll<HTMLElement>('[data-tramo]')];
    const puntos = pasosLi.map((li) => li.querySelector<HTMLElement>('.pas__punto'));
    if (!tramos.length) return () => {};
    const horizontal = tramos[0]!.offsetWidth > tramos[0]!.offsetHeight;
    const eje = horizontal ? 'scaleX' : 'scaleY';
    lista.classList.add('is-vivo');
    pasosLi[0]?.classList.add('is-llegado');

    const largos = tramos.map((t) => (horizontal ? t.offsetWidth : t.offsetHeight) || 1);
    const total = largos.reduce((a, b) => a + b, 0);
    const marcar = (avance: number) => {
      let recorrido = 0;
      pasosLi.forEach((li, i) => {
        if (i > 0) recorrido += largos[i - 1]!;
        li.classList.toggle('is-llegado', i === 0 || avance * total >= recorrido - 1);
      });
    };

    gsap.set(tramos, { [eje]: 0 });
    const tl = gsap.timeline({
      scrollTrigger: horizontal
        ? { trigger: lista, start: 'top 78%', end: 'top 38%', scrub: 0.4 }
        : {
            trigger: puntos[0] ?? lista,
            start: 'center 62%',
            endTrigger: puntos.at(-1) ?? lista,
            end: 'center 62%',
            scrub: 0.4,
          },
      onUpdate: () => marcar(tl.progress()),
    });
    tramos.forEach((t, i) => tl.to(t, { [eje]: 1, ease: 'none', duration: largos[i]! / total }));
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set(tramos, { clearProps: 'transform' });
      lista.classList.remove('is-vivo');
      pasosLi.forEach((li) => li.classList.remove('is-llegado'));
    };
  });
  return () => limpiezas.forEach((f) => f());
}

export function iniciarMovimiento() {
  const mm = gsap.matchMedia();
  mm.add(
    {
      movil: '(max-width: 899px)',
      ordenador: '(min-width: 900px)',
      // Los pasos de los servicios cambian de vertical a horizontal a 1000 px: al cruzarlo se rehace todo.
      ancho: '(min-width: 1000px)',
      reduce: '(prefers-reduced-motion: reduce)',
    },
    (ctx) => {
      const { movil, reduce } = ctx.conditions as { movil: boolean; ordenador: boolean; reduce: boolean };
      if (reduce) return;
      tinta();
      pie();
      hilos();
      revelados(movil);
      const limpiarPasos = pasos(movil);
      const limpiarCamino = camino();
      const limpiarPasosServicio = pasosServicio();
      document.dispatchEvent(new CustomEvent('movimiento:listo', { detail: { gsap, ScrollTrigger, movil } }));
      return () => {
        limpiarPasos?.();
        limpiarCamino?.();
        limpiarPasosServicio();
      };
    },
  );

  // Las fuentes pueden cambiar alturas: recalcular cuando estén.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  // Un filtro que esconde filas mueve todo lo de debajo: recalcular, y lo que ya queda a la vista aparece.
  document.addEventListener('na:refrescar', () => ScrollTrigger.refresh());
}
