type SectionHeaderProps = {
  label: string;
  title: string;
  description: string;
};

export default function SectionHeader({
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-300">
        {label}
      </p>
      <h2 className="mb-3 text-3xl font-bold text-white">{title}</h2>
      <p className="max-w-3xl text-slate-400">{description}</p>
    </div>
  );
}