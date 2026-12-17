import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import type { IconType } from "react-icons";

import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  id?: string;
  leftIcon?: IconType;
  rightIcon?: IconType;
  containerClass?: string;
}

export const Button = ({
  id,
  children,
  containerClass,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  type = "button",
  ...props
}: PropsWithChildren<ButtonProps>) => {
  return (
    <button
      id={id}
      type={type}
      className={cn(
        "group relative z-10 inline-flex w-fit cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black transition-all duration-300 hover:shadow-[0_0_24px_rgba(237,255,102,0.35)] active:scale-95",
        containerClass
      )}
      {...props}
    >
      {LeftIcon ? (
        <LeftIcon className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}

      <span className="font-general relative inline-flex overflow-hidden text-xs font-semibold tracking-wider uppercase">
        <span className="translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
          {children}
        </span>
        <span className="absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
          {children}
        </span>
      </span>

      {RightIcon ? (
        <RightIcon className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </button>
  );
};
