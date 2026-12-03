// Pastel card with a coloured pill title - same look as the architecture slide.
// color: "blue" | "green" | "purple" | "orange" | "teal" | "red"
export default function Card({ title, color = "blue", className = "", children }) {
  return (
    <section className={`card card-${color} ${className}`}>
      {title && <h3 className={`pill pill-${color}`}>{title}</h3>}
      {children}
    </section>
  );
}
