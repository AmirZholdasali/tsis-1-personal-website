export default function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id={`${id}-heading`}
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-2xl text-slate-400">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
