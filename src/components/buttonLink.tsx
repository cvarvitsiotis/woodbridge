"use client";

import { AnchorHTMLAttributes, ReactNode } from "react";
import { ButtonVariants } from "@heroui/styles";
import { CustomButtonVariant, getStyledButtonClassName } from "@/components/styledButton";
import clsx from "clsx";
import { Ripple } from "m3-ripple";

import "m3-ripple/ripple.css";

export default function ButtonLink({
  href,
  isExternal = false,
  download,
  variant,
  customVariantColor,
  size,
  className,
  children,
}: {
  isExternal?: boolean;
  customVariantColor?: CustomButtonVariant;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement> &
  Pick<ButtonVariants, "size" | "variant">) {
  const buttonClassName = clsx(
    getStyledButtonClassName({
      customVariantColor,
      size,
      variant,
    }),
    className,
  );

  return (
    <a
      href={href}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      download={download}
      className={buttonClassName}
    >
      <Ripple />
      {children}
    </a>
  );
}
