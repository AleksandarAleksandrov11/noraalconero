/**
 * “¿Qué te pasa?”: situaciones con las palabras de la gente.
 * Cada una lleva a la página de su servicio.
 */
export interface Situacion {
  frase: string;
  servicio: string;
}

export const situaciones: Situacion[] = [
  {
    frase: 'Me han despedido',
    servicio: 'despidos',
  },
  {
    frase: 'Llevo meses sin cobrar',
    servicio: 'reclamacion-de-cantidad',
  },
  {
    frase: 'Me han denegado la incapacidad',
    servicio: 'incapacidad-permanente',
  },
  {
    frase: 'Quiero quedarme en España',
    servicio: 'extranjeria',
  },
  {
    frase: 'Quiero la nacionalidad',
    servicio: 'nacionalidad-espanola',
  },
  {
    frase: 'Mi hermano no quiere repartir la herencia',
    servicio: 'herencias',
  },
  {
    frase: 'Me quiero divorciar',
    servicio: 'divorcios',
  },
  {
    frase: 'Me deben dinero',
    servicio: 'reclamacion-de-cantidad',
  },
];
