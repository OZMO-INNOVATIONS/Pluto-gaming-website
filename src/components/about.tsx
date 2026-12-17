import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { BRAND } from "@/constants";

import { AnimatedTitle } from "./animated-title";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

export const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mt-24 mb-8 flex flex-col items-center gap-4 px-4 sm:mt-36 sm:gap-5">
        <p className="font-general rounded-full border border-black/15 bg-black/5 px-4 py-1 text-center text-[10px] tracking-[0.2em] uppercase">
          Welcome to {BRAND.fullName}
        </p>

        <AnimatedTitle containerClass="mt-2 !text-black text-center">
          {
            "B<b>e</b>yond the fr<b>o</b>ntier <br /> of orb<b>i</b>tal play"
          }
        </AnimatedTitle>

        <div className="about-subtext">
          <p className="font-semibold">
            {BRAND.fullName} — precision, speed, and zero-gravity warfare
          </p>
          <p className="mt-1 text-black/70">
            Built for tactical squads competing across connected space arenas
            and cloud platforms
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image shadow-2xl">
          <img
            src="/img/about.webp"
            alt="Plutoz Gaming World"
            className="absolute top-0 left-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};
