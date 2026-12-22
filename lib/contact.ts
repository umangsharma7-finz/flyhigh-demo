/** FlyHigh's phone numbers, email, WhatsApp and address, as the reference has them. */
export const contact = {
  mobile: "+91 93226 27766",
  mobileHref: "tel:+919322627766",
  office: "+91 22 2682 8346",
  officeHref: "tel:+912226828346",
  email: "flyhighfreightservices@gmail.com",
  whatsappNumber: "919322627766",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Arjun%20House%2C%20Sahar%20Cargo%2C%20Andheri%20East%2C%20Mumbai%20400099",
};

/** A wa.me link that opens WhatsApp with `text` already typed. */
export function whatsappHref(text: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** The default "WhatsApp" link used in the CTA band and on /contact. */
export const whatsappHello = whatsappHref("Hello, I have a shipment to discuss.");

/** A mailto link with a subject and body filled in. */
export function mailtoHref(subject: string, body: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
