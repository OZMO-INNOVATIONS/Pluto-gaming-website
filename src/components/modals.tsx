import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { TiLocationArrow } from "react-icons/ti";

import { BRAND, HERO_REALMS, VIDEO_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

import { PoweredByOzmo } from "./ozmo-badge";

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

const ModalShell = ({
  isOpen,
  onClose,
  children,
  maxWidthClass = "max-w-4xl",
}: ModalShellProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 text-blue-50 shadow-2xl",
          maxWidthClass
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition hover:border-yellow-300 hover:text-yellow-300"
        >
          <IoClose className="size-5" />
        </button>

        {children}
      </div>
    </div>
  );
};

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

const TRAILER_VIDEOS = [
  VIDEO_LINKS.hero1,
  VIDEO_LINKS.hero2,
  VIDEO_LINKS.hero3,
  VIDEO_LINKS.hero4,
] as const;

export const TrailerModal = ({
  isOpen,
  onClose,
  initialIndex = 1,
}: TrailerModalProps) => {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);

  useEffect(() => {
    if (isOpen) setSelectedIndex(initialIndex);
  }, [isOpen, initialIndex]);

  const activeRealm = HERO_REALMS[selectedIndex - 1] ?? HERO_REALMS[0];
  const activeVideo = TRAILER_VIDEOS[selectedIndex - 1] ?? TRAILER_VIDEOS[0];

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidthClass="max-w-5xl">
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-4 pr-14 sm:px-6 sm:pr-16">
          <div>
            <p className="font-general text-[10px] tracking-widest text-yellow-300 uppercase">
              {BRAND.fullName} // Official Showcase
            </p>
            <h3 className="font-zentry text-xl tracking-wide uppercase sm:text-2xl">
              {activeRealm.title} — {activeRealm.subtitle}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {HERO_REALMS.map((realm) => (
              <button
                key={realm.id}
                type="button"
                onClick={() => setSelectedIndex(realm.id)}
                className={cn(
                  "font-general cursor-pointer rounded-full border px-3 py-1.5 text-[11px] uppercase transition",
                  selectedIndex === realm.id
                    ? "border-yellow-300 bg-yellow-300 text-black"
                    : "border-white/15 bg-white/5 text-blue-50/75 hover:border-white/40 hover:text-white"
                )}
              >
                0{realm.id} · {realm.title}
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            key={activeVideo}
            src={activeVideo}
            controls
            autoPlay
            playsInline
            className="size-full object-cover"
          />
        </div>
      </div>
    </ModalShell>
  );
};

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "join" | "prologue";
}

const PLATFORMS = ["PC (Steam / Epic)", "PlayStation 5", "Xbox Series X|S", "Cloud Play"] as const;

export const JoinModal = ({
  isOpen,
  onClose,
  mode = "join",
}: JoinModalProps) => {
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<string>(PLATFORMS[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) setSubmitted(false);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidthClass="max-w-xl">
      <div className="relative overflow-hidden p-7 sm:p-9">
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-violet-300/25 blur-3xl" />

        {mode === "prologue" ? (
          <div className="relative space-y-5">
            <p className="font-general text-[10px] tracking-widest text-yellow-300 uppercase">
              {BRAND.fullName} Chronicles // Chapter 01
            </p>
            <h3 className="special-font font-zentry text-3xl leading-none uppercase sm:text-5xl">
              The Fr<b>o</b>zen C<b>o</b>re Awakens
            </h3>
            <p className="font-circular-web text-sm leading-relaxed text-blue-50/80 sm:text-base">
              In 2149, deep-orbit miners cracked Plutoz&apos;s nitrogen crust
              and uncovered the{" "}
              <span className="text-yellow-300">Cryo Lattice</span> — an ancient
              alien engine linking four parallel battlegrounds across space-time.
            </p>
            <p className="font-circular-web text-sm leading-relaxed text-blue-50/70">
              As an Orbital Pioneer for {BRAND.fullName}, you command adaptive
              exosuits, forge on-chain relics in the Chrono Forge, and defend
              humanity&apos;s last frontier against the Void Syndicates.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="font-general text-[10px] text-blue-50/50 uppercase">
                  Release
                </p>
                <p className="font-zentry mt-1 text-lg text-yellow-300">
                  Season 01
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="font-general text-[10px] text-blue-50/50 uppercase">
                  Genre
                </p>
                <p className="font-zentry mt-1 text-lg">3D Action RPG</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="font-general text-[10px] text-blue-50/50 uppercase">
                  Squads
                </p>
                <p className="font-zentry mt-1 text-lg">1 - 12 Players</p>
              </div>
            </div>
          </div>
        ) : submitted ? (
          <div className="relative space-y-4 py-6 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-yellow-300/20 text-yellow-300">
              <TiLocationArrow className="size-7" />
            </div>
            <h3 className="special-font font-zentry text-3xl uppercase sm:text-4xl">
              Welc<b>o</b>me to Plut<b>o</b>z
            </h3>
            <p className="font-circular-web mx-auto max-w-sm text-sm text-blue-50/80">
              Early access invite queued for{" "}
              <span className="font-semibold text-white">{email}</span> on{" "}
              <span className="text-yellow-300">{platform}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="font-general mt-2 cursor-pointer rounded-full bg-yellow-300 px-6 py-2.5 text-xs font-semibold text-black uppercase transition hover:opacity-90"
            >
              Back to Universe
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative space-y-5">
            <div>
              <p className="font-general text-[10px] tracking-widest text-yellow-300 uppercase">
                {BRAND.fullName} // Early Access
              </p>
              <h3 className="special-font font-zentry mt-1 text-3xl leading-none uppercase sm:text-5xl">
                J<b>o</b>in the Orb<b>i</b>t
              </h3>
              <p className="font-circular-web mt-2 text-sm text-blue-50/75">
                Reserve your Pioneer callsign and receive closed-beta drops for{" "}
                {BRAND.fullName}.
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="pluto-email"
                className="font-general block text-[11px] tracking-wider text-blue-50/70 uppercase"
              >
                Email Address
              </label>
              <input
                id="pluto-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pioneer@plutozgaming.com"
                className="font-circular-web w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-300"
              />
            </div>

            <div className="space-y-2">
              <p className="font-general text-[11px] tracking-wider text-blue-50/70 uppercase">
                Preferred Platform
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PLATFORMS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPlatform(item)}
                    className={cn(
                      "font-circular-web cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs transition",
                      platform === item
                        ? "border-yellow-300 bg-yellow-300/15 text-yellow-300"
                        : "border-white/10 bg-white/5 text-blue-50/75 hover:border-white/30"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="font-general flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-yellow-300 px-6 py-3 text-xs font-bold tracking-wider text-black uppercase transition hover:brightness-105"
            >
              Request Beta Key
              <TiLocationArrow className="size-4" />
            </button>

            <div className="flex justify-center pt-1">
              <PoweredByOzmo theme="on-dark" />
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
};
