export const createWhatsAppLink = (phoneNumber, message) =>
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
