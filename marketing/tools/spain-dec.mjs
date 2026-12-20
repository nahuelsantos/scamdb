// Spain, in Spanish (tú): three catalogue entries added Dec 15, 2026 — fake bank app update, holiday listing with
// AI photos, and the message in a booking site's real chat. All messages are the entries' written examples, labelled.
// No platform or bank name on the images ([banco], [plataforma]).
export const SPAIN_DEC = [
  { id: 'w52-mon-fake-bank-app', week: '2026-12-W52', lang: 'es', entry: 'es/fake-bank-app-update', seed: 1901, slides: [
    { type: 'cover', eyebrow: '<b>Alerta</b> · España · móviles Android', title: '“Actualiza la app\nde tu banco”', sub: 'Un enlace para instalar la “nueva versión”. Lo que instalas es una app falsa que lee tus SMS y vacía tu cuenta.', icon: 'sms' },
    { type: 'message', eyebrow: '<b>El mensaje</b> · 2 de 4', msg: { sender: '“[banco]”', channel: 'SMS', writtenFrom: 'Maldita.es (17 mar. 2026) e INCIBE',
      text: '{{1|Estimado cliente, su aplicación de banca móvil está obsoleta}} y {{2|será desactivada en 24 horas.}} {{3|Descargue la nueva versión segura aquí: [enlace]}}' },
      notes: ['Tu app “caduca”', 'Prisa: 24 horas', 'Un enlace para instalar'] },
    { type: 'todo', eyebrow: '<b>Qué hacer</b> · 3 de 4', title: 'Qué hacer', items: ['Las apps del banco, [[solo desde Google Play o la App Store]], buscándolas tú.', '¿El móvil avisa de “origen desconocido”, o la app pide accesibilidad o leer tus SMS? Para.', '¿Ya la instalaste? Modo avión, llama a tu banco desde otro teléfono y desinstálala.', 'Cambia tus claves desde un dispositivo limpio y denuncia.'] },
    { type: 'cta', eyebrow: 'Envíanos el tuyo · 4 de 4', url: 'scamdb.dev/catalogue/es/fake-bank-app-update' },
    { type: 'messageX', size: 'x', eyebrow: '<b>Alerta</b> · España', title: 'Tu banco no te manda apps por SMS', msg: { sender: '“[banco]”', writtenFrom: 'Maldita.es (17 mar. 2026) e INCIBE',
      text: '{{1|Su aplicación de banca móvil está obsoleta}} y {{2|será desactivada en 24 horas.}} {{3|Descargue la nueva versión aquí: [enlace]}}' },
      notes: ['Tu app “caduca”', 'Prisa: 24 horas', 'Un enlace para instalar'] },
  ] },
  { id: 'w52-tue-fake-holiday-listing', week: '2026-12-W52', lang: 'es', entry: 'es/fake-holiday-listing', seed: 1902, slides: [
    { type: 'cover', eyebrow: '<b>Viajes de Navidad</b> · España', title: 'El alojamiento\nque no existe', sub: 'Fotos hechas con IA, un precio de chollo y pago por adelantado. Al llegar, la dirección lleva a otro sitio.', icon: 'house' },
    { type: 'message', eyebrow: '<b>La opinión que lo delata</b> · 2 de 5', msg: { sender: 'Opinión de un huésped', channel: 'Web de reservas', writtenFrom: 'Xataka (9 jul. 2026) y Maldita.es',
      text: '{{1|Es una estafa.}} La dirección nos llevó a otro hotel que no corresponde al apartamento. {{2|No existe.}} Nunca respondieron y no nos devolvieron el dinero.' },
      notes: ['Lee las opiniones más recientes', '“No existe” o “estafa”: no reserves'] },
    { type: 'list', eyebrow: '<b>Señales</b> · 3 de 5', title: 'Antes de reservar, mira esto', itemSize: 38,
      items: [['Fotos', 'Demasiado perfectas: luces raras, ningún detalle real.'], ['Nuevo', 'Anuncio sin historial, u opiniones que dicen “no existe”.'], ['Precio', 'Muy por debajo de la zona.'], ['Mapa', 'La dirección no aparece fuera de la plataforma ni en el mapa.']] },
    { type: 'todo', eyebrow: '<b>Qué hacer</b> · 4 de 5', title: 'Qué hacer', items: ['Busca el edificio en el mapa y el nombre del alojamiento en Google.', 'Si puedes, llama antes de pagar.', '[[Paga siempre dentro de la plataforma]]: si pagas fuera, pierdes su protección.', '¿Ya pagaste? Reclama en la app, avisa a tu banco y denuncia.'] },
    { type: 'cta', eyebrow: 'Envíanos el tuyo · 5 de 5', url: 'scamdb.dev/catalogue/es/fake-holiday-listing' },
    { type: 'messageX', size: 'x', eyebrow: '<b>Viajes de Navidad</b> · España', title: 'Busca el alojamiento en el mapa', msg: { sender: 'Opinión de un huésped', writtenFrom: 'Xataka (9 jul. 2026) y Maldita.es',
      text: '{{1|Es una estafa.}} La dirección nos llevó a otro hotel. {{2|No existe.}} No nos devolvieron el dinero.' },
      notes: ['Fotos demasiado perfectas', 'Precio de chollo', 'Paga solo dentro de la plataforma'] },
  ] },
  { id: 'w52-wed-booking-chat', week: '2026-12-W52', lang: 'es', entry: 'es/hotel-booking-confirmation', seed: 1903, slides: [
    { type: 'cover', eyebrow: '<b>Alerta</b> · reservas de hotel', title: '“Su reserva podría\nser cancelada”', sub: 'Llega por el chat oficial de la web de reservas, desde la cuenta real del hotel. Aun así, es una estafa.', icon: 'card' },
    { type: 'message', eyebrow: '<b>El mensaje</b> · 2 de 4', msg: { sender: '“El hotel”', channel: 'Chat de la plataforma', writtenFrom: 'WWWhat’s new (7 dic. 2026), Maldita.es e INCIBE',
      text: '{{1|Estimado huésped, su reserva podría ser cancelada}} por un error al verificar su método de pago. {{2|Verifíquelo a través de este enlace personal: [enlace]}}. {{3|La plataforma cargará el importe y se lo devolverá en un minuto.}}' },
      notes: ['Amenaza con cancelar', 'Un enlace para la tarjeta', '“Se lo devolvemos en un minuto”'] },
    { type: 'todo', eyebrow: '<b>Qué hacer</b> · 3 de 4', title: 'Qué hacer', items: ['La plataforma [[nunca te pide datos de pago por mensaje]], ni en su propio chat.', 'Que sepa tu nombre y tus fechas no lo hace real: la cuenta del hotel está robada.', 'No pagues fuera de la plataforma. Mira tu reserva en la app y contacta desde ahí.', '¿Diste la tarjeta? Llama ya a tu banco para bloquearla.'] },
    { type: 'cta', eyebrow: 'Envíanos el tuyo · 4 de 4', url: 'scamdb.dev/catalogue/es/hotel-booking-confirmation' },
    { type: 'messageX', size: 'x', eyebrow: '<b>Alerta</b> · reservas de hotel', title: 'Ni en el chat oficial', msg: { sender: '“El hotel” · chat', writtenFrom: 'WWWhat’s new (7 dic. 2026), Maldita.es e INCIBE',
      text: '{{1|Su reserva podría ser cancelada}} por un error con su método de pago. {{2|Verifíquelo aquí: [enlace]}}' },
      notes: ['Amenaza con cancelar', 'Un enlace para la tarjeta', 'Desde la cuenta real del hotel'] },
  ] },
];
