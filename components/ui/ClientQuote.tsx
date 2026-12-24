type ClientQuoteProps = {
  quote: string;
  name: string;
};

/** A client's words, large and plain, under a rule. The name sits on the left on desktop. */
export function ClientQuote({ quote, name }: ClientQuoteProps) {
  return (
    <figure className="grid gap-5 border-t border-rule pt-8 lg:grid-cols-[1fr_3fr] lg:gap-10">
      <blockquote className="text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">“{quote}”</blockquote>
      <figcaption className="font-display text-lg font-bold lg:order-first lg:pt-1.5">{name}</figcaption>
    </figure>
  );
}
