import { useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import { BRAND, PLUTO_REALMS, UNIVERSE_METRICS } from "@/constants";
import { cn } from "@/lib/utils";

import { AnimatedTitle } from "./animated-title";
import { Button } from "./button";

interface RealmsProps {
  onOpenJoin?: () => void;
}

export const Realms = ({ onOpenJoin }: RealmsProps) => {
  const [activeId, setActiveId] = useState<string>(PLUTO_REALMS[0].id);

  const activeRealm =
    PLUTO_REALMS.find((realm) => realm.id === activeId) ?? PLUTO_REALMS[0];

  return (
    <section
      id="realms"
      className="relative w-screen overflow-hidden bg-neutral-950 py-16 text-blue-50 sm:py-20"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-violet-300/15 blur-3xl" />

      <div className="container mx-auto px-4 md:px-10">
        {/* Live Telemetry Bar */}
        <div className="mb-14 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md sm:mb-20 sm:p-6 lg:grid-cols-4">
          {UNIVERSE_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="border-white/10 px-1 py-1 sm:px-2 lg:border-r lg:last:border-r-0"
            >
              <p className="font-zentry text-2xl text-yellow-300 sm:text-3xl md:text-4xl">
                {metric.value}
              </p>
              <p className="font-general mt-1 text-[10px] tracking-wider text-blue-50/65 uppercase sm:text-[11px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div className="mb-10 flex flex-col items-center text-center sm:mb-14">
          <p className="font-general text-[10px] tracking-[0.25em] text-yellow-300 uppercase">
            Gameplay Pillars // {BRAND.fullName}
          </p>
          <AnimatedTitle containerClass="mt-4 text-center">
            {"Ch<b>o</b>ose your <br /> orb<b>i</b>tal mode"}
          </AnimatedTitle>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
            {PLUTO_REALMS.map((realm) => {
              const isSelected = realm.id === activeRealm.id;
              return (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => setActiveId(realm.id)}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300 sm:p-6",
                    isSelected
                      ? "border-yellow-300 bg-white/[0.08] shadow-[0_0_30px_rgba(237,255,102,0.12)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                  )}
                >
                  <p
                    className={cn(
                      "font-general text-[10px] tracking-widest uppercase",
                      isSelected ? "text-yellow-300" : "text-blue-50/50"
                    )}
                  >
                    {realm.badge}
                  </p>
                  <h3 className="font-zentry mt-1.5 text-2xl tracking-wide uppercase sm:mt-2 sm:text-3xl">
                    {realm.title}
                  </h3>
                  <p className="font-circular-web mt-1.5 text-xs text-blue-50/70 sm:mt-2 sm:text-sm">
                    {realm.headline}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black lg:col-span-7">
            <div className="relative h-56 w-full sm:h-80">
              <video
                key={activeRealm.video}
                src={activeRealm.video}
                autoPlay
                loop
                muted
                playsInline
                className="size-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6">
                <span className="font-general rounded-full border border-yellow-300/40 bg-black/75 px-3 py-1 text-[10px] tracking-widest text-yellow-300 uppercase backdrop-blur-sm">
                  {activeRealm.badge}
                </span>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:space-y-6 sm:p-8">
              <div>
                <h4 className="special-font font-zentry text-2xl uppercase sm:text-4xl">
                  {activeRealm.title}
                </h4>
                <p className="font-circular-web mt-2 text-xs leading-relaxed text-blue-50/75 sm:text-base">
                  {activeRealm.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {activeRealm.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3.5"
                  >
                    <p className="font-general text-[9px] tracking-wider text-blue-50/50 uppercase sm:text-[10px]">
                      {stat.label}
                    </p>
                    <p className="font-zentry mt-1 text-base text-yellow-300 sm:text-xl">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                rightIcon={TiLocationArrow}
                onClick={onOpenJoin}
                containerClass="w-full sm:w-fit bg-yellow-300 text-black"
              >
                Deploy Into {activeRealm.title}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
