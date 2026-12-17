import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { PropsWithChildren, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTitleProps {
  containerClass?: string;
}

export const AnimatedTitle = ({
  children,
  containerClass,
}: PropsWithChildren<AnimatedTitleProps>) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "100 bottom",
          end: "center bottom",
          toggleActions: "play none none reverse",
        },
      });

      titleAnimation.to(".animated-word", {
        opacity: 1,
        transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
        ease: "power2.inOut",
        stagger: 0.02,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={cn("animated-title", containerClass)}>
      {/* eslint-disable-next-line @typescript-eslint/no-base-to-string */}
      {children
        ?.toString()
        .split("<br />")
        .map((line, lineIndex) => (
          <h1
            key={lineIndex}
            className="flex-center max-w-full flex-wrap gap-1.5 px-2 sm:gap-2 sm:px-10 md:gap-3"
          >
            {line.split(" ").map((word, wordIndex) => (
              <span
                key={`${lineIndex}-${wordIndex}`}
                className="animated-word"
                dangerouslySetInnerHTML={{ __html: word }}
              />
            ))}
          </h1>
        ))}
    </div>
  );
};
