import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import { BRAND, HERO_REALMS, VIDEO_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

import { Button } from "./button";
import { PoweredByOzmo } from "./ozmo-badge";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onWatchTrailer?: (activeIndex: number) => void;
}

const VIDEO_KEYS = ["hero1", "hero2", "hero3", "hero4"] as const;

export const Hero = ({ onWatchTrailer }: HeroProps) => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const nextVideoRef = useRef<HTMLVideoElement>(null);

  const totalVideos = 4;
  const upcomingVideoIndex = (currentIndex % totalVideos) + 1;

  const selectVideo = (index: number) => {
    setHasClicked(true);
    setCurrentIndex(index);
  };

  const handleMiniVideoClick = () => {
    selectVideo(upcomingVideoIndex);
  };

  const getVideoSrc = (i: number) => {
    const key = VIDEO_KEYS[i - 1] ?? VIDEO_KEYS[0];
    return VIDEO_LINKS[key];
  };

  const handleVideoLoad = () => {
    setLoadedVideos((prevVideos) => prevVideos + 1);
  };

  useEffect(() => {
    if (loadedVideos >= totalVideos - 1) setIsLoading(false);
  }, [loadedVideos]);

  // Safety fallback so loading overlay never stalls on slow or deferred video loads
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });

        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => {
            void nextVideoRef.current?.play();
          },
        });

        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0 0 40% 10%",
    });

    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0 0 0 0",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const activeRealm = HERO_REALMS[currentIndex - 1] ?? HERO_REALMS[0];

  return (
    <section id="hero" className="relative h-dvh w-screen overflow-x-hidden">
      {isLoading && (
        <div className="flex-center fixed inset-0 z-100 h-dvh w-screen flex-col gap-5 overflow-hidden bg-black px-4 text-blue-50">
          <div className="three-body">
            <div className="three-body__dot" />
            <div className="three-body__dot" />
            <div className="three-body__dot" />
          </div>
          <p className="font-general text-center text-xs tracking-[0.35em] text-blue-50/80 uppercase">
            Entering {BRAND.fullName}
          </p>
          <PoweredByOzmo theme="on-dark" />
        </div>
      )}

      <div
        id="video-frame"
        className="bg-blue-75 relative z-10 h-dvh w-screen overflow-hidden rounded-lg"
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-44 cursor-pointer overflow-hidden rounded-2xl border border-white/20 shadow-[0_0_50px_rgba(87,36,255,0.35)] sm:size-64">
            <div
              onClick={handleMiniVideoClick}
              className="group relative origin-center scale-75 opacity-25 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100 sm:scale-50 sm:opacity-0"
              title="Switch Orbit Sector"
            >
              <video
                src={getVideoSrc(upcomingVideoIndex)}
                loop
                muted
                playsInline
                preload="auto"
                id="current-video"
                className="size-44 origin-center scale-150 object-cover object-center sm:size-64"
                onLoadedData={handleVideoLoad}
                onError={handleVideoLoad}
              />
              <span className="font-general pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-2.5 py-1 text-[9px] tracking-widest whitespace-nowrap text-yellow-300 uppercase backdrop-blur-sm sm:bottom-3 sm:px-3 sm:text-[10px]">
                Next Sector →
              </span>
            </div>
          </div>

          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            playsInline
            preload="auto"
            id="next-video"
            className="absolute-center invisible absolute z-20 size-44 object-cover object-center sm:size-64"
            onLoadedData={handleVideoLoad}
            onError={handleVideoLoad}
          />

          <video
            src={getVideoSrc(currentIndex)}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute top-0 left-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
            onError={handleVideoLoad}
          />

          {/* Subtle gradient vignette for crisp text readability */}
          <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
        </div>

        <h1 className="special-font hero-heading text-blue-75 absolute right-4 bottom-4 z-40 sm:right-5 sm:bottom-5">
          Aren<b>a</b>
        </h1>

        <div className="absolute top-0 left-0 z-40 size-full">
          <div className="mt-20 px-4 sm:mt-24 sm:px-10">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md sm:mb-3 sm:px-3.5 sm:py-1.5">
              <span className="size-2 animate-pulse rounded-full bg-yellow-300" />
              <span className="font-general text-[9px] tracking-[0.18em] text-blue-50 uppercase sm:text-[10px]">
                {BRAND.fullName} · {activeRealm.title}
              </span>
            </div>

            <h1 className="special-font hero-heading text-blue-100">
              Plut<b>o</b>z
            </h1>

            <p className="font-robert-regular mb-4 max-w-64 text-xs text-blue-100/90 sm:mb-5 sm:max-w-72 sm:text-base">
              {BRAND.tagline} <br />
              {BRAND.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                id="watch-trailer"
                leftIcon={TiLocationArrow}
                onClick={() => onWatchTrailer?.(currentIndex)}
                containerClass="bg-yellow-300 flex-center gap-1 px-5 py-2.5 sm:px-7 sm:py-3"
              >
                Watch Trailer
              </Button>
            </div>

            <div className="mt-3 sm:mt-4">
              <PoweredByOzmo theme="on-dark" className="px-3 py-1" />
            </div>
          </div>

          {/* Interactive Sector Switcher HUD */}
          <div className="absolute bottom-5 left-4 z-40 flex items-center gap-1.5 sm:bottom-6 sm:left-10 sm:gap-2">
            {HERO_REALMS.map((realm) => (
              <button
                key={realm.id}
                type="button"
                onClick={() => selectVideo(realm.id)}
                className={cn(
                  "font-general cursor-pointer rounded-full border px-2.5 py-1 text-[10px] tracking-wider uppercase backdrop-blur-md transition-all sm:px-3",
                  currentIndex === realm.id
                    ? "border-yellow-300 bg-yellow-300 font-bold text-black"
                    : "border-white/20 bg-black/45 text-blue-50/85 hover:border-white/50 hover:text-white"
                )}
              >
                0{realm.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute right-4 bottom-4 text-black sm:right-5 sm:bottom-5">
        Aren<b>a</b>
      </h1>
    </section>
  );
};
