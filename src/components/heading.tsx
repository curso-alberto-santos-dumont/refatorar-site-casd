import type { ReactNode } from "react";

const colors = { yellow: "text-brand-yellow", blue: "text-brand-blue", white: "text-white" };

type HeadingProps = {
  children: ReactNode;
  color?: keyof typeof colors;
  className?: string;
};

/** Default section heading (h2) of the site. */
export function Heading({ children, color = "yellow", className = "" }: HeadingProps) {
  return (
    <h2 className={`text-3xl leading-tight font-semibold md:text-4xl ${colors[color]} ${className}`}>
      {children}
    </h2>
  );
}
