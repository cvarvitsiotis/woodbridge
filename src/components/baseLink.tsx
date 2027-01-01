import clsx from "clsx";
import NextLink from "next/link";
import { MouseEventHandler, ReactNode } from "react";
import { getBaseLinkStyle } from "@/styles/styles";

export default function BaseLink({
  href,
  isExternal = false,
  prefetch,
  scroll,
  className,
  underline,
  applyBaseLinkStyle = true,
  onClick,
  "aria-label": ariaLabel,
  children,
}: {
  href: string;
  isExternal?: boolean;
  prefetch?: boolean;
  scroll?: boolean;
  className?: string;
  underline?: boolean;
  applyBaseLinkStyle?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
  children: ReactNode;
}) {
  return (
    <NextLink
      href={href}
      prefetch={prefetch}
      scroll={scroll}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className={clsx(applyBaseLinkStyle && getBaseLinkStyle(underline), className)}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </NextLink>
  );
}
