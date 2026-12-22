import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { linkTextClasses } from "@/components/ui/TextLink";
import { contact } from "@/lib/contact";

const title = "Terms of use | FlyHigh Freight Services";
const description =
  "Terms for using the FlyHigh Freight Services website. The site gives general information; a shipment is governed by the quote and documents for that job.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms"
      title="Terms of use"
      intro="These terms cover the use of this website. They are separate from the terms of any shipment."
      sections={[
        {
          title: "What this site is",
          body: "This website describes the services of FlyHigh Freight Services, Mumbai. It gives general information to help you decide whether to get in touch. Nothing on it is an offer, a rate or a promise of a transit time.",
        },
        {
          title: "Quotes and shipments",
          body: "A price is given only in a written quote for a specific shipment. Each shipment is carried on the terms stated in that quote and in the transport documents for the job, such as the air waybill or the bill of lading.",
        },
        {
          title: "Names on this site",
          body: "Company names shown as clients belong to their owners and are listed to show the kind of work FlyHigh does. Client comments are shown as they were given to us.",
        },
        {
          title: "The 3D models",
          body: "The moving models on these pages are illustrations of how freight is handled. They do not show a particular port, vessel, aircraft or warehouse.",
        },
        {
          title: "Contact",
          body: (
            <>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${contact.email}`} className={`${linkTextClasses} break-all`}>
                {contact.email}
              </a>
              .
            </>
          ),
        },
      ]}
    />
  );
}
