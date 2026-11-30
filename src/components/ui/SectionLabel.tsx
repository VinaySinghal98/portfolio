interface SectionLabelProps {
  number: string;
  label: string;
}

export default function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-12">
      <span className="font-mono text-xs text-accent">{number}</span>
      <div className="h-px w-8 bg-border" />
      <span className="text-xs uppercase tracking-widest text-muted">{label}</span>
    </div>
  );
}
