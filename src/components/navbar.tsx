import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";

import { BRAND, NAV_ITEMS } from "@/constants";
import { cn } from "@/lib/utils";

import { Button } from "./button";
import { PoweredByOzmo } from "./ozmo-badge";

interface NavbarProps {
  onOpenJoin?: () => void;
}

export const Navbar = ({ onOpenJoin }: NavbarProps) => {
  const navContainerRef = useRef<HTMLElement>(null);
  const audioElementRef = useRef<HTMLAudioElement>(null);
  const lastScrollYRef = useRef(0);

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isFloating, setIsFloating] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { y: currentScrollY } = useWindowScroll();

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) void audioElementRef.current?.play();
    else audioElementRef.current?.pause();
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY <= 10) {
      setIsNavVisible(true);
      setIsFloating(false);
    } else if (currentScrollY > lastScrollYRef.current) {
      setIsNavVisible(false);
      setIsFloating(true);
    } else if (currentScrollY < lastScrollYRef.current) {
      setIsNavVisible(true);
      setIsFloating(true);
    }

    lastScrollYRef.current = currentScrollY;
  }, [currentScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.25,
      ease: "power2.out",
    });
  }, [isNavVisible]);

  return (
    <header
      ref={navContainerRef}
      className={cn(
        "fixed inset-x-3 top-3 z-50 h-14 rounded-2xl border transition-colors duration-500 sm:inset-x-6 sm:top-4 sm:h-16",
        isFloating
          ? "border-white/15 bg-black/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="flex size-full items-center justify-between px-3.5 sm:px-6">
        <div className="flex items-center gap-4 sm:gap-7">
          <a
            href="#hero"
            className="group flex items-center gap-2 transition hover:opacity-90 sm:gap-2.5"
          >
            <img
              src="/img/logo.png"
              alt="Plutoz Gaming Logo"
              className="size-8 rounded-full object-contain ring-1 ring-white/20 sm:size-9"
            />
            <div className="flex flex-col leading-none">
              <span className="special-font font-zentry text-lg tracking-wider text-white uppercase sm:text-xl">
                Plut<b>o</b>z
              </span>
              <span className="font-general hidden text-[8px] tracking-[0.25em] text-yellow-300 uppercase sm:block">
                Gaming
              </span>
            </div>
          </a>

          <Button
            id="play-now-button"
            rightIcon={TiLocationArrow}
            onClick={onOpenJoin}
            containerClass="bg-yellow-300 text-black md:flex hidden px-5 py-2.5"
          >
            Play Now
          </Button>
        </div>

        <div className="flex h-full items-center">
          <nav className="hidden md:flex md:items-center">
            {NAV_ITEMS.map(({ label, href }) => (
              <a key={href} href={href} className="nav-hover-btn">
                {label}
              </a>
            ))}
          </nav>

          <div className="ml-3 flex items-center gap-2.5 sm:ml-6 sm:gap-3">
            <button
              type="button"
              onClick={toggleAudioIndicator}
              className="flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2.5 py-2 transition hover:border-yellow-300/60 sm:px-3"
              title={isAudioPlaying ? "Pause Soundtrack" : "Play Soundtrack"}
              aria-label={isAudioPlaying ? "Pause Soundtrack" : "Play Soundtrack"}
            >
              <audio
                ref={audioElementRef}
                src="/audio/loop.mp3"
                className="hidden"
                loop
              />

              {Array.from({ length: 4 }, (_, i) => (
                <div
                  key={i + 1}
                  className={cn(
                    "indicator-line",
                    isIndicatorActive && "active"
                  )}
                  style={{ animationDelay: `${(i + 1) * 0.1}s` }}
                />
              ))}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white md:hidden"
            >
              {isMobileMenuOpen ? (
                <IoClose className="size-5" />
              ) : (
                <HiOutlineMenuAlt3 className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mt-2 max-h-[82dvh] overflow-y-auto rounded-2xl border border-white/15 bg-black/95 p-5 shadow-2xl backdrop-blur-lg md:hidden">
          <p className="font-general mb-3 text-[10px] tracking-widest text-yellow-300 uppercase">
            {BRAND.fullName} // Navigation
          </p>
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-zentry border-b border-white/10 pb-2 text-2xl tracking-wide text-blue-50 uppercase transition hover:text-yellow-300"
              >
                {label}
              </a>
            ))}
            <Button
              rightIcon={TiLocationArrow}
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenJoin?.();
              }}
              containerClass="mt-2 w-full bg-yellow-300 text-black"
            >
              Play Now
            </Button>

            <div className="mt-3 flex justify-center pt-1">
              <PoweredByOzmo theme="on-dark" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
