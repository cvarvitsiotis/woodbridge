import clsx from "clsx";
import { ReactNode } from "react";

export default function Prose({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={clsx("mx-auto w-full max-w-[72ch]", className)}>
      {children}
    </div>
  );
}
