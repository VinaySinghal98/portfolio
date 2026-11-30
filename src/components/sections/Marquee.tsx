import { SKILLS } from "@/lib/data";

export default function Marquee() {
  const doubled = [...SKILLS, ...SKILLS];

  return (
    <div className="border-y border-border py-5 overflow-hidden bg-surface">
      <div className="flex gap-8 animate-marquee whitespace-nowrap w-max">
        {doubled.map((skill, i) => (
          <span key={i} className="text-sm font-mono text-muted flex items-center gap-8">
            {skill}
            <span className="text-accent">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
