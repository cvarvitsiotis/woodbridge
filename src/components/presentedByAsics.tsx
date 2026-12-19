import { AsicsLogo } from "@/components/icons";
import { urls } from "@/config/data";
import clsx from "clsx";
import BaseLink from "@/components/baseLink";

export default function PresentedByAsics({
  isBreadcrumb,
  isFooter,
  isHomePageFooter,
  isMenuFooter,
  isHomePage,
}: {
  isBreadcrumb?: boolean;
  isFooter?: boolean;
  isHomePageFooter?: boolean;
  isMenuFooter?: boolean;
  isHomePage?: boolean;
}) {
  return (
    <div
      className={clsx(
        "flex items-center justify-center gap-1",
        (isBreadcrumb || isFooter || isHomePageFooter || isMenuFooter) && "text-sm",
        (isBreadcrumb || isFooter || isHomePageFooter) && "flex-col gap-0.5 sm:flex-row sm:gap-1",
        isHomePage ? "text-white" : isFooter ? "text-green-200" : "text-zinc-600",
        isHomePage && "text-xl tracking-tighter",
        isHomePage && "not-short:md:text-2xl",
      )}
    >
      <span className={clsx(isBreadcrumb && "hidden sm:block")}>Presented by</span>
      <BaseLink isExternal href={urls.partners.asics} aria-label="Visit ASICS">
        <AsicsLogo
          color={isHomePage ? "text-white" : isFooter ? "text-green-200" : undefined}
          height={isHomePage ? "h-12 not-short:md:h-14" : undefined}
        />
      </BaseLink>
    </div>
  );
}
