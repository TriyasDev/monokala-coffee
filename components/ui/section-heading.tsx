type SectionHeadingProps = { id?: string; title: string; subtitle?: string };

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 id={id} className="font-heading text-2xl font-black text-primary sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
    </div>
  );
}