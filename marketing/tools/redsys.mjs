// Spain: the Redsys card-data breach (late Nov 2026) and the scams that follow it. Spanish from Spain (tú).
// Sources: Infobae, "Ciberataque a Redsys: cómo saber si tu tarjeta está afectada y qué hacer para protegerte" (2026-12-15);
// El Independiente, "Cómo blindar tu tarjeta tras el ciberataque a Redsys…" (2026-12-15). Both messages are written by
// scamdb (no fake message is quoted in the press); the call follows the example in Infobae's article.
const FROM = 'Infobae y El Independiente (15 dic. 2026)';
const SMS = { sender: '“Seguridad [banco]”', channel: 'SMS', writtenFrom: FROM,
  text: '{{1|AVISO: su tarjeta ha sido afectada por la incidencia de seguridad de Redsys.}} Para evitar cargos no autorizados, {{2|compruebe y bloquee su tarjeta aquí: [enlace]}}' };
const CALL = { sender: 'Número desconocido', channel: 'Llamada', writtenFrom: FROM,
  text: 'Le llamamos por su tarjeta terminada en [número]. {{1|Hemos detectado un cargo sospechoso}} y lo estamos anulando. {{2|Léame el código que le acaba de llegar por SMS.}}' };

export const REDSYS = [
  { id: 'w51-wed-redsys', week: '2026-12-W51', lang: 'es', entry: null, seed: 1701, slides: [
    { type: 'cover', eyebrow: '<b>Alerta</b> · tras el ataque a Redsys', title: '“Tu tarjeta está\nafectada”', sub: 'La brecha de Redsys es real. Los avisos que te llegan ahora pidiéndote datos, no.', icon: 'card' },
    { type: 'message', eyebrow: '<b>El SMS</b> · 2 de 5', msg: SMS, notes: ['Usa una noticia real', 'Un enlace para “comprobar”', 'Luego te pide datos o códigos'] },
    { type: 'message', eyebrow: '<b>La llamada</b> · 3 de 5', msg: CALL, notes: ['Sabe datos de tu tarjeta', 'Ese código no anula: [[autoriza el cargo]]'] },
    { type: 'todo', eyebrow: '<b>Qué hacer</b> · 4 de 5', title: 'Qué hacer', items: ['Ningún banco te pide el [[CVV ni el código SMS]].', 'Llama tú al número de la app o del dorso de la tarjeta y pregunta si está afectada.', 'No pulses enlaces de SMS ni de correos.', '¿Un cargo que no reconoces? Bloquea la tarjeta en la app, pide una nueva y reclama por escrito.'] },
    { type: 'cta', eyebrow: 'Envíanos el tuyo · 5 de 5', url: 'scamdb.dev/catalogue/es/card-breach-alert' },
    { type: 'messageX', size: 'x', eyebrow: '<b>Alerta</b> · tras el ataque a Redsys', title: 'Ningún banco te pide el código', msg: SMS, notes: ['Usa una noticia real', 'Un enlace para “comprobar”', 'Luego te pide datos o códigos'] },
  ] },
];
