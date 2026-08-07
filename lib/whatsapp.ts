export const WHATSAPP_NUMBER = "9843499140"

// Nepal country code (977) + local number, formatted for wa.me links
const WHATSAPP_INTL = `977${WHATSAPP_NUMBER}`

export function whatsappOrderLink(message = "Namaste! I'd like to order Shyam Juju Dhau.") {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`
}
