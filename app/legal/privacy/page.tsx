import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { linkTextClasses } from "@/components/ui/TextLink";
import { contact } from "@/lib/contact";

const title = "Privacy | FlyHigh Freight Services";
const description =
  "How the FlyHigh Freight Services website handles your information. The site stores nothing you type into it.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy"
      title="Privacy"
      intro="In short, this website keeps none of your information. The details are below."
      sections={[
        {
          title: "What the site collects",
          body: "Nothing you type into this site is stored by it. There is no account, no login and no database behind these pages. The site sets no advertising cookies.",
        },
        {
          title: "The quote form",
          body: "The quote form puts what you typed into a WhatsApp message or an email on your own device. Nothing reaches FlyHigh Freight Services until you press send in that app. Once you send it, the message is held by WhatsApp or your email provider under their terms, and by us in our phone or inbox.",
        },
        {
          title: "What we do with an enquiry",
          body: "We use the details you send to prepare a quote and to arrange the shipment if you go ahead. Shipping goods needs some of those details to be shared with airlines, shipping lines, customs and our partners at the destination. We do not sell them to anyone.",
        },
        {
          title: "Hosting",
          body: "The site is hosted by Vercel, which keeps ordinary server logs such as the address a request came from. Fonts are served from the site itself.",
        },
        {
          title: "Ask us",
          body: (
            <>
              To ask what we hold about you, or to have it removed, write to{" "}
              <a href={`mailto:${contact.email}`} className={`${linkTextClasses} break-all`}>
                {contact.email}
              </a>{" "}
              or call{" "}
              <a href={contact.mobileHref} className={linkTextClasses}>
                {contact.mobile}
              </a>
              .
            </>
          ),
        },
      ]}
    />
  );
}
