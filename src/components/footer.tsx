import { HiArrowUp } from "react-icons/hi";

import { BRAND, NAV_ITEMS, SOCIAL_LINKS } from "@/constants";

import { PoweredByOzmo } from "./ozmo-badge";

export const Footer = () => {
  return (
    <footer className="relative w-screen overflow-hidden border-t border-white/10 bg-[#060608] text-white">
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-300/60 to-transparent" />

      <div className="container mx-auto px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-3">
              <img
                src="/img/logo.png"
                alt="Plutoz Gaming Logo"
                className="size-10 rounded-full object-contain ring-1 ring-white/20"
              />
              <div>
                <p className="special-font font-zentry text-2xl tracking-wider uppercase">
                  Plut<b>o</b>z Gaming
                </p>
                <p className="font-general text-[10px] tracking-[0.22em] text-yellow-300 uppercase">
                  Next-Gen 3D Universe
                </p>
              </div>
            </a>

            <p className="font-circular-web max-w-sm text-sm leading-relaxed text-white/60">
              Built for competitive squads and orbital pioneers. Cross-platform
              realms, zero-latency combat, and persistent progression.
            </p>

            {/* Exact PDF-faithful Ozmo Innovations white badge */}
            <div className="pt-1">
              <PoweredByOzmo theme="on-light" className="px-4 py-2" />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="font-general mb-4 text-[10px] tracking-[0.25em] text-yellow-300 uppercase">
              Explore Universe
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_ITEMS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-circular-web text-sm text-white/70 transition hover:text-yellow-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Actions */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="md:text-right">
              <p className="font-general mb-4 text-[10px] tracking-[0.25em] text-yellow-300 uppercase">
                Connect
              </p>
              <div className="flex flex-wrap gap-3 md:justify-end">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    title={label}
                    className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition duration-300 hover:-translate-y-0.5 hover:border-yellow-300 hover:text-yellow-300"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            <a
              href="#hero"
              className="font-general inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] tracking-widest text-white/80 uppercase transition hover:border-yellow-300 hover:text-yellow-300"
            >
              Back to Top
              <HiArrowUp className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-circular-web text-xs text-white/55">
            &copy; {new Date().getFullYear()}{" "}
            <strong className="font-semibold text-white">{BRAND.fullName}</strong>
            . All rights reserved.
          </p>

          <p className="font-general text-[10px] tracking-[0.18em] text-white/45 uppercase">
            Engineered by {BRAND.partner}
          </p>
        </div>
      </div>
    </footer>
  );
};
