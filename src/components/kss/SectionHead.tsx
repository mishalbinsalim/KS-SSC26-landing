import type { LucideIcon } from "lucide-react";

type Props = {
  eyebrow: string;
  eyebrowEn?: string;
  icon?: LucideIcon;
  title: React.ReactNode;
  body?: string;
  align?: "left" | "center";
};

export function SectionHead({ eyebrow, eyebrowEn, icon: Icon, title, body, align = "center" }: Props) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-[760px] text-center" : "max-w-[960px]"}>
      <span className="eyebrow-pill">
        {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
        <span>{eyebrow}</span>
        {eyebrowEn && (
          <>
            <span aria-hidden="true" className="opacity-50">
              •
            </span>
            <span className="mono-label">{eyebrowEn}</span>
          </>
        )}
      </span>
      <h2 className="mt-4 font-display text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.25] text-navy-ink">{title}</h2>
      {body && (
        <p className={`mt-3 text-[1rem] leading-relaxed text-ash ${centered ? "mx-auto max-w-[640px]" : ""}`}>
          {body}
        </p>
      )}
    </div>
  );
}
