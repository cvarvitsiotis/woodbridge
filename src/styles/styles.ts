import clsx from "clsx";
import { linkVariants } from "@heroui/styles";

export function getParagraphStyle(
  isLargerOnLargerScreen: boolean = false,
  isSerif: boolean = true,
) {
  const sizeOnSmallerScreen = isSerif ? "text-xl" : "text-lg";
  const sizeOnLargerScreen = !isLargerOnLargerScreen
    ? null
    : isSerif
      ? "sm:text-2xl"
      : "sm:text-xl";

  return clsx(
    isSerif ? "font-normal" : "font-light",
    sizeOnSmallerScreen,
    sizeOnLargerScreen,
    isSerif && "font-serif",
  );
}

export function getSubheaderStyle() {
  return "text-xl sm:text-2xl";
}

export function getPageGutterStyle() {
  return "mx-auto w-full max-w-384 px-3 sm:px-6";
}

export function getBaseLinkStyle(underline: boolean = false) {
  const linkSlots = linkVariants();

  return clsx(
    linkSlots.base(),
    underline ? "underline decoration-current/30 underline-offset-4" : "no-underline",
    "hover:opacity-80",
  );
}
