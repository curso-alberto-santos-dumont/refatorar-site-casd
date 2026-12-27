import type { ComponentProps } from "react";
import { SiteLink } from "./site-link";

const base =
  "inline-flex items-center justify-center rounded-sm px-6 py-3 text-center font-medium text-white transition-colors";

const variants = {
  blue: "bg-brand-blue hover:bg-brand-blue-dark",
  cyan: "bg-brand-cyan hover:bg-brand-blue",
  yellow: "bg-brand-yellow hover:bg-brand-yellow/85",
  banner: "border-2 border-white bg-brand-yellow hover:bg-brand-blue",
};

type Variant = { variant?: keyof typeof variants };

function classes(variant: keyof typeof variants, className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function ButtonLink({
  variant = "blue",
  className,
  ...props
}: ComponentProps<typeof SiteLink> & Variant) {
  return <SiteLink className={classes(variant, className)} {...props} />;
}

export function Button({ variant = "blue", className, ...props }: ComponentProps<"button"> & Variant) {
  return <button className={classes(variant, className)} {...props} />;
}
