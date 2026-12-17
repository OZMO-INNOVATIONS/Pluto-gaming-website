import { PropsWithChildren, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import { BRAND, VIDEO_LINKS } from "@/constants";

interface BentoTiltProps {
  className?: string;
}

const BentoTilt = ({
  children,
  className = "",
}: PropsWithChildren<BentoTiltProps>) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;

    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

interface BentoCardProps {
  src: string;
  tag: string;
  title: React.ReactNode;
  description?: string;
  onAction?: () => void;
}

const BentoCard = ({
  src,
  tag,
  title,
  description,
  onAction,
}: BentoCardProps) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <article className="relative size-full overflow-hidden">
      <video
        src={src}
        loop
        muted
        autoPlay
        playsInline
        className="absolute top-0 left-0 size-full object-cover object-center"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/80" />

      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50 sm:p-6">
        <div>
          <span className="font-general mb-2.5 inline-block rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] tracking-widest text-yellow-300 uppercase backdrop-blur-sm sm:mb-3">
            {tag}
          </span>
          <h2 className="bento-title special-font">{title}</h2>
          {description && (
            <p className="font-circular-web mt-2.5 max-w-72 text-xs leading-relaxed text-blue-50/85 sm:mt-3 md:text-sm">
              {description}
            </p>
          )}
        </div>

        <button
          ref={hoverButtonRef}
          type="button"
          onClick={onAction}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHoverOpacity(1)}
          onMouseLeave={() => setHoverOpacity(0)}
          className="border-hsla font-general relative mt-4 flex w-fit cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-black/80 px-4 py-2 text-[10px] tracking-wider text-white/90 uppercase backdrop-blur-sm transition hover:text-white sm:px-5 sm:text-[11px]"
        >
          <div
            className="pointer-events-none absolute -inset-px transition duration-300"
            style={{
              opacity: hoverOpacity,
              background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #edff6666, #00000026)`,
            }}
          />
          <TiLocationArrow className="relative z-20 text-yellow-300" />
          <span className="relative z-20">Explore Sector</span>
        </button>
      </div>
    </article>
  );
};

interface FeaturesProps {
  onOpenJoin?: () => void;
}

export const Features = ({ onOpenJoin }: FeaturesProps) => {
  return (
    <section id="features" className="bg-black pb-20 sm:pb-28">
      <div className="container mx-auto px-4 md:px-10">
        <div className="px-1 py-16 sm:px-5 sm:py-24 md:py-32">
          <p className="font-general text-xs tracking-[0.25em] text-yellow-300 uppercase">
            {BRAND.fullName} Ecosystem
          </p>
          <p className="font-circular-web mt-2 text-2xl text-blue-50 md:text-3xl">
            Into the Orbit Layer
          </p>

          <p className="font-circular-web mt-3 max-w-lg text-sm text-blue-50/65 sm:text-base">
            Immerse yourself in {BRAND.fullName}&apos;s interconnected universe
            where competitive combat, AI companions, and persistent progression
            converge into one seamless experience.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-5 h-80 w-full overflow-hidden rounded-xl sm:mb-7 sm:h-96 md:h-[65vh]">
          <BentoCard
            src={VIDEO_LINKS.feature1}
            tag="Core Engine"
            title={
              <>
                plut<b>o</b>z core
              </>
            }
            description="A cross-platform metagame launcher turning every match, raid, and quest into persistent orbital rewards."
            onAction={onOpenJoin}
          />
        </BentoTilt>

        <div className="grid grid-cols-1 gap-5 sm:gap-7 md:h-[135vh] md:grid-cols-2 md:grid-rows-3">
          <BentoTilt className="bento-tilt_1 border-hsla min-h-72 rounded-xl sm:min-h-80 md:col-span-1 md:row-span-2">
            <BentoCard
              src={VIDEO_LINKS.feature2}
              tag="Character Arsenal"
              title={
                <>
                  cr<b>y</b>o
                </>
              }
              description="Cybernetic exosuits and anime-inspired tactical skins engineered for zero-gravity warfare."
              onAction={onOpenJoin}
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 border-hsla min-h-64 rounded-xl sm:min-h-72 md:col-span-1">
            <BentoCard
              src={VIDEO_LINKS.feature3}
              tag="Squad Hub"
              title={
                <>
                  orb<b>i</b>t hub
                </>
              }
              description="A real-time social command deck for syndicates, tournaments, and seasonal leaderboards."
              onAction={onOpenJoin}
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 border-hsla min-h-64 rounded-xl sm:min-h-72 md:col-span-1">
            <BentoCard
              src={VIDEO_LINKS.feature4}
              tag="AI Tactician"
              title={
                <>
                  v<b>e</b>ga
                </>
              }
              description="An adaptive orbital AI co-pilot analyzing combat telemetry and optimizing your squad loadout."
              onAction={onOpenJoin}
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_2 min-h-56 rounded-xl sm:min-h-64">
            <button
              type="button"
              onClick={onOpenJoin}
              className="group flex size-full cursor-pointer flex-col justify-between bg-yellow-300 p-5 text-left transition hover:brightness-95 sm:p-6"
            >
              <div>
                <span className="font-general inline-block rounded-full bg-black/15 px-3 py-1 text-[10px] tracking-widest text-black uppercase">
                  Season 01 Drop
                </span>
                <h2 className="bento-title special-font mt-3 max-w-64 text-black">
                  M<b>o</b>re co<b>m</b>ing so<b>o</b>n!
                </h2>
              </div>

              <TiLocationArrow className="m-2 scale-[3.25] self-end text-black transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:m-3 sm:scale-[4]" />
            </button>
          </BentoTilt>

          <BentoTilt className="bento-tilt_2 border-hsla min-h-56 rounded-xl sm:min-h-64">
            <video
              src={VIDEO_LINKS.feature5}
              loop
              muted
              autoPlay
              playsInline
              className="size-full object-cover object-center"
            />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};
