"use client";

import { pages } from "@/config/site";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export default function Body({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const isHomePage = pathname === pages.home.path;

  return (
    <body className="relative isolate font-sans antialiased">
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none fixed inset-0 z-0 bg-linear-to-br from-indigo-200 to-[#ffd1b9]",
          isHomePage ? "from-65%" : "from-50%",
        )}
      />
      <div className="relative z-10">{children}</div>
    </body>
  );
}
