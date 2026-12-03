import { Link, type LinkProps } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BUTTON_PRIMARY, BUTTON_OUTLINE } from "./styles";

/** Section heading with the short gradient underline used across the mobile design. */
export const Heading = ({ children }: { children: string }) => (
  <div className="flex flex-col items-start gap-2">
    <h2 className="font-garotaSans text-[28px] font-normal leading-[34px] text-fg">{children}</h2>
    <span aria-hidden="true" className="h-0.5 w-12 rounded-sm bg-linear-to-r from-accent-strong to-accent-deep" />
  </div>
);

export const PrimaryLink = ({ children, ...props }: LinkProps) => (
  <Link className={BUTTON_PRIMARY} {...props}>
    {children}
    <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
  </Link>
);

export const OutlineLink = (props: LinkProps) => <Link className={BUTTON_OUTLINE} {...props} />;
