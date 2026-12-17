import gsap from "gsap";
import { useRef } from "react";

import { BRAND } from "@/constants";

import { AnimatedTitle } from "./animated-title";
import { Button } from "./button";
import { RoundedCorners } from "./rounded-corners";

interface StoryProps {
  onOpenPrologue?: () => void;
}

export const Story = ({ onOpenPrologue }: StoryProps) => {
  const frameRef = useRef<HTMLImageElement>(null);

  const handleMouseLeave = () => {
    const element = frameRef.current;

    if (!element) return;

    gsap.to(element, {
      duration: 0.3,
      rotateX: 0,
      rotateY: 0,
      ease: "power1.inOut",
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(element, {
      duration: 0.3,
      rotateX,
      rotateY,
      transformPerspective: 500,
      ease: "power1.inOut",
    });
  };

  return (
    <section id="story" className="min-h-dvh w-screen bg-black text-blue-50">
      <div className="flex size-full flex-col items-center py-14 pb-20 sm:pb-24">
        <p className="font-general text-[10px] tracking-[0.25em] text-yellow-300 uppercase">
          {BRAND.fullName} // Lore Archive
        </p>

        <div className="relative size-full">
          <AnimatedTitle containerClass="mt-4 sm:mt-5 pointer-events-none mix-blend-difference relative z-10 text-center">
            {"Chron<b>i</b>cles of <br /> the Cry<b>o</b> Belt"}
          </AnimatedTitle>

          <div className="story-img-container">
            <div className="story-img-mask">
              <div className="story-img-content">
                <img
                  ref={frameRef}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseLeave}
                  onMouseEnter={handleMouseLeave}
                  onMouseMove={handleMouseMove}
                  src="/img/entrance.webp"
                  alt="Plutoz Gaming Realm Entrance"
                  className="size-full object-contain sm:size-auto"
                />
              </div>
            </div>

            <RoundedCorners />
          </div>
        </div>

        <div className="mt-6 flex w-full justify-center px-6 sm:-mt-24 md:me-44 md:-mt-64 md:justify-end">
          <div className="flex h-full w-fit flex-col items-center md:items-start">
            <p className="font-circular-web mt-2 max-w-sm text-center text-sm text-blue-50/80 sm:text-base md:text-start">
              Beneath Plutoz&apos;s frozen horizon lies an ancient orbital grid
              waiting for pioneers brave enough to claim its core.
            </p>

            <Button
              id="realm-button"
              onClick={onOpenPrologue}
              containerClass="mt-5 bg-violet-50 text-black"
            >
              Discover Prologue
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
