/**
 * «¿Qué te pasa?»: situaciones con las palabras de la gente.
 * Cada respuesta, dos líneas como mucho. Datos legales en docs/fuentes-legales.md.
 */
export interface Situacion {
  frase: string;
  respuesta: string;
  servicio: string;
  enlace: string;
}

export const situaciones: Situacion[] = [
  {
    frase: 'Me han despedido',
    respuesta:
      'Tienes 20 días hábiles para reclamar, y el reloj ya corre. Trae la carta y el finiquito, y no firmes nada más.',
    servicio: 'despidos',
    enlace: 'Qué hacer con un despido',
  },
  {
    frase: 'Llevo meses sin cobrar',
    respuesta:
      'Se reclama con un 10 % de interés por el retraso. Si es grave, un juez puede romper el contrato con indemnización: no te vayas sin más.',
    servicio: 'reclamacion-de-cantidad',
    enlace: 'Cómo reclamar lo que te deben',
  },
  {
    frase: 'Me han denegado la incapacidad',
    respuesta:
      'Tienes 30 días para presentar la reclamación previa. Estudiamos tus informes y te decimos si merece la pena seguir.',
    servicio: 'incapacidad-permanente',
    enlace: 'Qué hacer si te la deniegan',
  },
  {
    frase: 'Quiero quedarme en España',
    respuesta:
      'Hay cinco tipos de arraigo y otras vías de residencia. Primero vemos cuál es la tuya; después, los papeles.',
    servicio: 'extranjeria',
    enlace: 'Ver las vías de residencia',
  },
  {
    frase: 'Quiero la nacionalidad',
    respuesta: 'Depende de tu país y de tus años de residencia legal. Te decimos cuándo puedes pedirla y qué te falta.',
    servicio: 'nacionalidad-espanola',
    enlace: 'Nacionalidad paso a paso',
  },
  {
    frase: 'Mi hermano no quiere repartir la herencia',
    respuesta:
      'Nadie está obligado a seguir en una copropiedad. Antes del juzgado hay que intentar un acuerdo, y te ayudamos a lograrlo.',
    servicio: 'herencias',
    enlace: 'Cómo desbloquear una herencia',
  },
  {
    frase: 'Me quiero divorciar',
    respuesta:
      'Con acuerdo o sin él, con hijos o sin ellos. Te explicamos los pasos y lo que conviene dejar por escrito.',
    servicio: 'divorcios',
    enlace: 'Cómo es un divorcio',
  },
  {
    frase: 'Me deben dinero',
    respuesta:
      'Una factura, un préstamo, un trabajo sin pagar. Vemos qué pruebas tienes y la forma más directa de reclamarlo.',
    servicio: 'reclamacion-de-cantidad',
    enlace: 'Cómo reclamar una deuda',
  },
];
