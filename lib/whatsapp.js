// Genera un enlace de WhatsApp con un mensaje inicial ya escrito.
export function whatsappLink(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const PHONES = {
  jorge: '573175103393',
  javier: '573008142955',
  david: '573165392913',
};

export const contactLink = (phone, name) =>
  whatsappLink(phone, `Hola ${name}, vengo de la web de Emcotic y me gustaría conversar contigo.`);
