/** List with blue tick marks (styled in globals.css as .tick). */
export function TickList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`tick ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
