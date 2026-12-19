import clsx from "clsx";
import { ReactNode } from "react";

export default function SectionHeading({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <h2 className={clsx(className)}>{children}</h2>;
}
