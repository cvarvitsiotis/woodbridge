"use client";

import { ReactNode } from "react";
import { Button, ButtonRootProps } from "@heroui/react";
import { ButtonVariants, buttonVariants } from "@heroui/styles";
import clsx from "clsx";
import { Ripple } from "m3-ripple";

import "m3-ripple/ripple.css";

export type CustomButtonVariant = "ghostPrimary" | "ghostSecondary";

export function getStyledButtonClassName({
  customVariantColor,
  isIconOnly,
  size,
  variant,
}: {
  customVariantColor?: CustomButtonVariant;
} & Pick<ButtonVariants, "isIconOnly" | "size" | "variant">) {
  return clsx(
    buttonVariants({ isIconOnly, size, variant }),
    customVariantColor === "ghostPrimary" && "border-accent text-accent hover:bg-accent",
    customVariantColor === "ghostSecondary" &&
      "border-violet-500 text-violet-500 hover:bg-violet-500",
    (customVariantColor === "ghostPrimary" || customVariantColor === "ghostSecondary") &&
      "border-2 transition duration-200 hover:text-white",
  );
}

export default function StyledButton({
  variant,
  customVariantColor,
  size,
  isIconOnly,
  "aria-label": ariaLabel,
  onPress,
  className,
  children,
}: {
  customVariantColor?: CustomButtonVariant;
  children: ReactNode;
} & Omit<ButtonRootProps, "className"> & { className?: string }) {
  return (
    <Button
      variant={variant}
      size={size}
      isIconOnly={isIconOnly}
      aria-label={ariaLabel}
      className={clsx(
        getStyledButtonClassName({
          customVariantColor,
          isIconOnly,
          size,
          variant,
        }),
        className,
      )}
      onPress={onPress}
    >
      <Ripple />
      {children}
    </Button>
  );
}
