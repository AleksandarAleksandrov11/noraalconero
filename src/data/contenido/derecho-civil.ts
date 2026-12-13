import { BOE, type ContenidoServicio } from './tipos';

export const derechoCivil: ContenidoServicio = {
  slug: 'derecho-civil',
  titulo: 'Abogada de *Derecho civil* en Medina de Pomar',
  frase: 'Contratos, alquileres, propiedades compartidas y daños. Lo de todos los días, con claridad.',
  suena: [
    'Mi casero no me devuelve la fianza.',
    'Tenemos una finca a medias y no hay forma de venderla.',
    'He firmado un contrato y no lo cumplen.',
    'Me han causado unos daños y nadie quiere pagar.',
  ],
  ayudamos: [
    'Contratos: revisarlos antes de firmar y reclamar si no se cumplen.',
    'Alquileres: duración, prórrogas, fianza y entrega de la vivienda.',
    'Propiedades compartidas: cómo salir de una copropiedad.',
    'Daños y perjuicios: reclamar lo que te han roto o te han hecho perder.',
    'Dinero que te deben entre particulares.',
  ],
  bloque: {
    titulo: 'Alquiler de vivienda, *lo básico*',
    filas: [
      {
        nombre: 'Duración',
        texto: 'Si es tu casa habitual, puedes quedarte al menos cinco años, o siete si el casero es una empresa.',
      },
      { nombre: 'Fianza', texto: 'Un mes de renta.' },
      {
        nombre: 'Devolución',
        texto: 'Si tardan más de un mes desde que entregas las llaves, lo que te deben genera intereses.',
      },
      {
        nombre: 'Entrega',
        texto: 'Al acabar, se firma el estado de la vivienda. Si no se firma, se presume que la dejaste bien.',
      },
    ],
  },
  pasos: [
    { titulo: 'Leemos los papeles.', texto: 'El contrato, los mensajes y las fotos.' },
    { titulo: 'Te decimos qué puedes pedir.', texto: 'Y también lo que no.' },
    { titulo: 'Intento de acuerdo.', texto: 'Antes de demandar, la ley pide intentarlo.' },
    { titulo: 'Demanda, si hace falta.', texto: 'Con las pruebas ordenadas.' },
  ],
  ojo: {
    grande: 'Daños: un año.',
    texto:
      'Si alguien te causa un daño por un descuido, tienes un año para reclamarlo desde que lo sabes. No lo dejes para cuando tengas tiempo.',
  },
  preguntas: [
    {
      pregunta: 'Tengo una finca a medias: ¿qué opciones hay?',
      respuesta:
        'Nadie está obligado a seguir siendo copropietario. Si se puede dividir, se divide. Si no, uno se la queda pagando a los demás o, sin acuerdo, se vende y se reparte el precio.',
    },
    {
      pregunta: '¿Qué pasa si no me devuelven la fianza?',
      respuesta:
        'El casero tiene que devolverla al acabar el contrato, salvo que haya daños o deudas que la justifiquen. Pasado un mes desde que entregas las llaves, genera intereses. Fotos y un documento de entrega firmado ayudan mucho.',
    },
    {
      pregunta: '¿Cuánto dura un contrato de alquiler?',
      respuesta:
        'Lo que pactéis, pero en tu vivienda habitual puedes seguir hasta cinco años, o siete si el casero es una empresa. Después, si nadie avisa, se prorroga año a año hasta tres más.',
    },
    {
      pregunta: '¿Qué hago si no cumplen un contrato?',
      respuesta:
        'Reclamar por escrito que lo cumplan y guardar copia. Puedes exigir que se cumpla o que se termine. En los dos casos, puedes pedir además una indemnización por los daños.',
    },
  ],
  relacionados: ['herencias', 'reclamacion-de-cantidad'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Código Civil, arts. 400, 404, 1124, 1902 y 1968', url: BOE.cc },
    { texto: 'Ley de Arrendamientos Urbanos, arts. 9, 10 y 36', url: BOE.lau },
    { texto: 'Ley Orgánica 1/2025, art. 5', url: BOE.masc },
  ],
  orden: ['suena', 'ayudamos', 'ojo', 'bloque', 'pasos', 'preguntas'],
};
