import { visionAndMission } from "@/data/about";
import { Reveal } from "@/components/ui/Reveal";

interface VisionAndMissionProps {
  surface?: "white" | "cream";
}

export function VisionAndMission({
  surface = "cream",
}: VisionAndMissionProps) {
  const isCream = surface === "cream";
  const sectionClassName = isCream
    ? "border-b border-gold-500/20 bg-surface-cream py-10 sm:py-14"
    : "border-b border-gold-500/20 bg-surface-white py-10 sm:py-14";
  const cardClassName = isCream
    ? "w-full rounded-2xl border border-gold-500/30 bg-surface-white p-5 shadow-xs sm:p-7"
    : "w-full rounded-2xl border border-gold-500/30 bg-surface-cream/60 p-5 shadow-xs sm:p-7";

  return (
    <section className={sectionClassName}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {visionAndMission.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 70} className="flex">
              <div className={cardClassName}>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  {item.label}
                </p>
                <h2 className="mt-1.5 font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  {item.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
