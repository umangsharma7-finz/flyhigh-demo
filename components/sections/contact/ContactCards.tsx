import { cardClasses } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { linkTextClasses } from "@/components/ui/TextLink";
import { contact, whatsappHello } from "@/lib/contact";

const bigLink = "mt-3 block font-display font-bold hover:text-blue-deep";
const smallLink = `inline-block py-2 ${linkTextClasses}`;

/** Four cards: mobile and WhatsApp, office line, email, address. */
export function ContactCards() {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className={`${cardClasses} p-6`}>
        <Eyebrow>Mobile and WhatsApp</Eyebrow>
        <a href={contact.mobileHref} className={`${bigLink} py-2.5 text-xl`}>
          {contact.mobile}
        </a>
        <a href={whatsappHello} target="_blank" rel="noopener" className={smallLink}>
          Message on WhatsApp
        </a>
      </div>
      <div className={`${cardClasses} p-6`}>
        <Eyebrow>Office</Eyebrow>
        <a href={contact.officeHref} className={`${bigLink} py-2.5 text-xl`}>
          {contact.office}
        </a>
        <p className="text-soft">Pickup runs round the clock.</p>
      </div>
      <div className={`${cardClasses} p-6`}>
        <Eyebrow>Email</Eyebrow>
        <a href={`mailto:${contact.email}`} className={`${bigLink} break-all py-1 text-lg`}>
          {contact.email}
        </a>
      </div>
      <div className={`${cardClasses} p-6`}>
        <Eyebrow>Address</Eyebrow>
        <address className="mt-3 not-italic leading-7">
          Arjun House, Sahar Cargo
          <br />
          Andheri East
          <br />
          Mumbai 400099
        </address>
        <a href={contact.mapsHref} target="_blank" rel="noopener" className={smallLink}>
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
