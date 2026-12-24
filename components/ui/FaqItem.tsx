type FaqItemProps = {
  question: string;
  answer: string;
};

/** One accordion row: native <details>, styled in globals.css (.faq). */
export function FaqItem({ question, answer }: FaqItemProps) {
  return (
    <details className="faq border-b border-line">
      <summary className="group flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-3.5">
        <h3 className="font-sans! text-lg leading-snug! font-semibold! tracking-normal! text-pretty! transition-colors group-hover:text-blue-deep">
          {question}
        </h3>
      </summary>
      <p className="max-w-[70ch] pb-[18px] text-soft">{answer}</p>
    </details>
  );
}
