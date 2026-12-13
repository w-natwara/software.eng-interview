import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", id }: Props) {
  const center = align === "center";
  return (
    <div id={id} className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className={`eyebrow ${center ? "justify-center" : ""}`}>
          <span className="h-px w-6 bg-accent-500" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-2xl font-semibold leading-snug text-plum-900 sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-base text-plum-600">{description}</p>}
    </div>
  );
}
