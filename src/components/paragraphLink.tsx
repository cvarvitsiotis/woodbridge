import clsx from "clsx";
import { getParagraphStyle } from "@/styles/styles";
import { ReactNode } from "react";
import BaseLink from "@/components/baseLink";

export default function ParagraphLink({
  href,
  isExternal = false,
  isLargerOnLargerScreen = false,
  isSerif = true,
  inheritTypography = false,
  className,
  children,
}: {
  href: string;
  isExternal?: boolean;
  isLargerOnLargerScreen?: boolean;
  isSerif?: boolean;
  inheritTypography?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <BaseLink
      href={href}
      isExternal={isExternal}
      underline
      className={clsx(
        !inheritTypography && getParagraphStyle(isLargerOnLargerScreen, isSerif),
        className,
      )}
    >
      {children}
    </BaseLink>
  );
}
