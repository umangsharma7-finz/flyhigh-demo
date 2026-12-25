"use client";

import { useRef, useState, useSyncExternalStore, type ChangeEvent, type MouseEvent } from "react";
import { cardClasses } from "@/components/ui/Card";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import { plainText } from "@/lib/glossary";
import { getService, services } from "@/lib/services";

/*
 * The quote form, as on the reference: nothing is posted anywhere. The two
 * "Send" links carry a WhatsApp / mailto URL built from the fields, so the
 * message opens in the visitor's own app, ready to send. The links stay faded
 * until name, goods, from and to are filled in.
 *
 * One change from the reference: there, a faded link can still be reached
 * with Tab and opened with Enter, sending an empty request. Here, using a
 * faded link shows a message under each missing field and moves focus to
 * the first one instead.
 *
 * Service pages link here as /quote?service=air: that service starts out chosen.
 */

/** ?service= from the address, read in the browser only, so /quote stays a static page. */
const noSubscribe = () => () => {};
const readServiceParam = () => new URLSearchParams(window.location.search).get("service") ?? "";

type Values = {
  name: string;
  company: string;
  phone: string;
  service: string;
  goods: string;
  weight: string;
  from: string;
  to: string;
  date: string;
  note: string;
};
type Field = keyof Values;

const empty: Values = {
  name: "",
  company: "",
  phone: "",
  service: "",
  goods: "",
  weight: "",
  from: "",
  to: "",
  date: "",
  note: "",
};

/** Required fields, in the order they appear, with the message shown when empty. */
const required: { field: Field; message: string }[] = [
  { field: "name", message: "Enter your name." },
  { field: "goods", message: "Say what the goods are." },
  { field: "from", message: "Enter where the goods are now." },
  { field: "to", message: "Enter where the goods have to go." },
];

/** The message text, line for line as the reference builds it. */
function buildMessage(v: Values) {
  return [
    "Quote request for FlyHigh Freight Services",
    "",
    `Name: ${v.name}`,
    v.company && `Company: ${v.company}`,
    v.phone && `Phone: ${v.phone}`,
    v.service && `Service: ${v.service}`,
    `Goods: ${v.goods}`,
    v.weight && `Weight and size: ${v.weight}`,
    `From: ${v.from}`,
    `To: ${v.to}`,
    v.date && `Needed by: ${v.date}`,
    v.note && `Notes: ${v.note}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const labelClasses = "mb-1.5 block text-[14px] font-semibold";
const fieldBase =
  "block min-h-12 w-full rounded-[10px] border-[1.5px] bg-card px-[14px] py-[11px] text-[16px] text-ink placeholder:text-soft focus:shadow-[0_0_0_3px_var(--color-field-ring)] focus:outline-none";
const sendBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border-[1.5px] px-[22px] text-base font-semibold transition-colors active:translate-y-px";

export function QuoteForm() {
  const fromLink = getService(useSyncExternalStore(noSubscribe, readServiceParam, () => ""));
  const [typed, setValues] = useState<Omit<Values, "service"> & { service?: string }>({ ...empty, service: undefined });
  // The linked service counts until the visitor picks another one.
  const values: Values = { ...typed, service: typed.service ?? fromLink?.name ?? "" };
  const chosen = services.find((s) => s.name === values.service);
  // Messages only appear once someone has tried to send an incomplete form.
  const [showErrors, setShowErrors] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const missing = required.filter((r) => !values[r.field].trim());
  const ready = missing.length === 0;
  const message = buildMessage(values);

  const set = (field: Field) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues({ ...typed, [field]: e.target.value });

  /** Stop an incomplete send, show the messages and focus the first missing field. */
  const guard = (e: MouseEvent<HTMLAnchorElement>) => {
    if (ready) return;
    e.preventDefault();
    setShowErrors(true);
    formRef.current?.querySelector<HTMLInputElement>(`#q-${missing[0].field}`)?.focus();
  };

  const errorFor = (field: Field) =>
    showErrors ? missing.find((r) => r.field === field)?.message : undefined;

  /** Props shared by every input: id, value, onChange, and the error wiring. */
  const fieldProps = (field: Field) => {
    const error = errorFor(field);
    return {
      id: `q-${field}`,
      value: values[field],
      onChange: set(field),
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `q-${field}-error` : undefined,
      className: `${fieldBase} ${error ? "border-error focus:border-error" : "border-field-line focus:border-blue-deep"}`,
    };
  };

  const errorText = (field: Field) => {
    const error = errorFor(field);
    return error ? (
      <p id={`q-${field}-error`} className="mt-1.5 text-sm font-medium text-error">
        {error}
      </p>
    ) : null;
  };

  const faded = ready ? "" : "opacity-50";

  return (
    <form
      ref={formRef}
      className={`${cardClasses} grid gap-5 p-5 sm:p-8`}
      noValidate
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="q-name">Your name</label>
          <input {...fieldProps("name")} autoComplete="name" required />
          {errorText("name")}
        </div>
        <div>
          <label className={labelClasses} htmlFor="q-company">Company</label>
          <input {...fieldProps("company")} autoComplete="organization" />
        </div>
        <div>
          <label className={labelClasses} htmlFor="q-phone">Phone</label>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" />
        </div>
        <div>
          <label className={labelClasses} htmlFor="q-service">Service</label>
          <select {...fieldProps("service")}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>
      {chosen && (
        <div className="rounded-[10px] bg-blue-wash px-4 py-3 text-[14px]">
          <p className="font-semibold">What we need to know for {chosen.inSentence}</p>
          <ul className="mt-1 divide-y divide-rule/40">
            {chosen.sendUs.map((item) => (
              <li key={item} className="py-1.5">{plainText(item)}</li>
            ))}
          </ul>
          <p className="mt-1 text-soft">Use &ldquo;Anything else&rdquo; for whatever has no field of its own.</p>
        </div>
      )}
      <div>
        <label className={labelClasses} htmlFor="q-goods">What are the goods?</label>
        <input {...fieldProps("goods")} required />
        {errorText("goods")}
      </div>
      <div>
        <label className={labelClasses} htmlFor="q-weight">Weight and size, or number of containers</label>
        <input {...fieldProps("weight")} />
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={labelClasses} htmlFor="q-from">From</label>
          <input {...fieldProps("from")} placeholder="City or port" required />
          {errorText("from")}
        </div>
        <div>
          <label className={labelClasses} htmlFor="q-to">To</label>
          <input {...fieldProps("to")} placeholder="City or port" required />
          {errorText("to")}
        </div>
        <div>
          <label className={labelClasses} htmlFor="q-date">Needed by</label>
          <input {...fieldProps("date")} type="date" />
        </div>
      </div>
      <div>
        <label className={labelClasses} htmlFor="q-note">Anything else</label>
        <textarea {...fieldProps("note")} rows={3} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener"
          onClick={guard}
          className={`${sendBase} border-transparent bg-action text-white hover:bg-action-hover ${faded}`}
        >
          Send on WhatsApp
        </a>
        <a
          href={mailtoHref("Quote request", message)}
          onClick={guard}
          className={`${sendBase} border-ink bg-transparent text-ink hover:bg-ink hover:text-card ${faded}`}
        >
          Send by email
        </a>
      </div>
      <p className="text-sm text-soft">
        Fill in your name, the goods and the two places, then choose how to send it. The message
        opens in your own WhatsApp or mail app, ready for you to send. This site keeps no copy.
      </p>
      {/* Read out once when the messages appear, so screen reader users hear why nothing opened. */}
      <p role="status" className="sr-only">
        {showErrors && !ready ? `${missing.length} required ${missing.length === 1 ? "field is" : "fields are"} empty.` : ""}
      </p>
    </form>
  );
}
