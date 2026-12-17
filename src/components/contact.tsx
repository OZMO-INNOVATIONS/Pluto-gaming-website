import { BRAND } from "@/constants";

import { Button } from "./button";

interface ImageClipBoxProps {
  src: string;
  alt: string;
  clipClass?: string;
}

const ImageClipBox = ({ src, alt, clipClass }: ImageClipBoxProps) => (
  <div className={clipClass}>
    <img src={src} alt={alt} />
  </div>
);

interface ContactProps {
  onOpenJoin?: () => void;
}

export const Contact = ({ onOpenJoin }: ContactProps) => {
  return (
    <section
      id="contact"
      className="my-14 min-h-96 w-screen px-4 sm:my-20 sm:px-10"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black py-20 text-blue-50 shadow-2xl sm:py-24">
        <div className="absolute top-0 -left-20 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/contact-1.webp"
            alt="Plutoz Arena 1"
            clipClass="contact-clip-path-1"
          />

          <ImageClipBox
            src="/img/contact-2.webp"
            alt="Plutoz Arena 2"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
          />
        </div>

        <div className="pointer-events-none absolute -top-12 right-0 w-44 opacity-25 sm:top-1/2 sm:right-6 sm:w-56 sm:opacity-100 md:right-10 lg:top-20 lg:w-80">
          <ImageClipBox
            src="/img/swordman-partial.webp"
            alt="Plutoz Vanguard Partial"
            clipClass="absolute md:scale-125"
          />

          <ImageClipBox
            src="/img/swordman.webp"
            alt="Plutoz Vanguard"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center px-5 text-center">
          <p className="font-general text-[10px] tracking-[0.25em] text-yellow-300 uppercase">
            {BRAND.fullName} // Closed Beta
          </p>

          <p className="special-font font-zentry mt-8 w-full text-4xl leading-[0.92] sm:mt-10 sm:text-5xl md:text-[6rem]">
            C<b>o</b>mmand the
            <br /> next fr<b>o</b>ntier <br /> of orb<b>i</b>tal play
          </p>

          <Button
            onClick={onOpenJoin}
            containerClass="mt-8 bg-yellow-300 text-black sm:mt-10"
          >
            Join Plutoz Beta
          </Button>
        </div>
      </div>
    </section>
  );
};
