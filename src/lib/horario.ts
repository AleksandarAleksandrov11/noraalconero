/**
 * Estado del despacho en directo («Abierto ahora, hasta las 14:00»), siempre con la hora de España,
 * esté donde esté el ordenador de quien mira. Función pura: se prueba con cualquier fecha.
 */
import { horario, diasCerrados, ZONA_HORARIA } from '../config/despacho';

const NOMBRES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIAS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const formato = new Intl.DateTimeFormat('en-US', {
  timeZone: ZONA_HORARIA,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  weekday: 'short',
  hourCycle: 'h23',
});

interface Momento {
  fecha: string; // AAAA-MM-DD en España
  dia: number; // 0 domingo … 6 sábado
  minutos: number; // desde medianoche
}

export function enEspana(d: Date): Momento {
  const p: Record<string, string> = {};
  for (const { type, value } of formato.formatToParts(d)) p[type] = value;
  const hora = Number(p.hour) % 24;
  return {
    fecha: `${p.year}-${p.month}-${p.day}`,
    dia: DIAS[p.weekday ?? 'Sun'] ?? 0,
    minutos: hora * 60 + Number(p.minute),
  };
}

const aMinutos = (hhmm: string) => {
  const [h = '0', m = '0'] = hhmm.split(':');
  return Number(h) * 60 + Number(m);
};

function sumarDias(fecha: string, n: number): string {
  const [a, m, d] = fecha.split('-').map(Number) as [number, number, number];
  const t = new Date(Date.UTC(a, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}

const tramosDe = (fecha: string, dia: number) => (diasCerrados.includes(fecha) ? [] : (horario[dia] ?? []));

export interface Estado {
  abierto: boolean;
  texto: string;
}

export function estadoDespacho(d: Date = new Date()): Estado {
  const ahora = enEspana(d);
  const hoy = tramosDe(ahora.fecha, ahora.dia);

  for (const [ini, fin] of hoy) {
    if (ahora.minutos >= aMinutos(ini) && ahora.minutos < aMinutos(fin)) {
      return { abierto: true, texto: `Abierto ahora, hasta las ${fin}` };
    }
  }
  for (const [ini] of hoy) {
    if (ahora.minutos < aMinutos(ini)) return { abierto: false, texto: `Cerrado, abre hoy a las ${ini}` };
  }
  for (let k = 1; k <= 21; k++) {
    const fecha = sumarDias(ahora.fecha, k);
    const dia = (ahora.dia + k) % 7;
    const tramos = tramosDe(fecha, dia);
    const primero = tramos[0];
    if (primero) {
      const cuando =
        k === 1
          ? 'mañana'
          : k < 7
            ? `el ${NOMBRES[dia]}`
            : `el ${NOMBRES[dia]} ${Number(fecha.slice(8, 10))}`;
      return { abierto: false, texto: `Cerrado, abre ${cuando} a las ${primero[0]}` };
    }
  }
  return { abierto: false, texto: 'Cerrado' };
}
