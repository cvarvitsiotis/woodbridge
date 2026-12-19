"use client";

import { ReactNode } from "react";
import { urls } from "@/config/data";
import { pages, siteConfig } from "@/config/site";
import PresentedByAsics from "@/components/presentedByAsics";
import { usePathname } from "next/navigation";
import Image, { StaticImageData } from "next/image";
import woodbridgeHigh from "@/../public/images/woodbridge-high-solo.png";
import northwoodHigh from "@/../public/images/northwood-high-solo.png";
import irvineTiming from "@/../public/images/irvine-timing.webp";
import clsx from "clsx";
import BaseLink from "@/components/baseLink";
import { getPageGutterStyle } from "@/styles/styles";

function FooterLink({ url, children }: { url: string; children: ReactNode }) {
  return (
    <BaseLink isExternal href={url}>
      {children}
    </BaseLink>
  );
}

function HostSchool({
  isFirst,
  url,
  name,
  imageWrapperClassName,
  imageSrc,
  imageClassName,
  isHomePage,
}: {
  isFirst: boolean;
  url: string;
  name: string;
  imageWrapperClassName: string;
  imageSrc: StaticImageData;
  imageClassName?: string;
  isHomePage: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-0.5 sm:gap-0">
      <p
        className={clsx(
          isFirst ? "basis-full sm:basis-auto" : "hidden",
          "sm:inline",
          "text-center sm:pr-1",
          isHomePage ? "text-zinc-600" : "text-slate-100",
        )}
      >
        {isFirst ? "Hosted by" : "and"}
      </p>
      <FooterLink url={url}>
        <div className={clsx("min-w-20 sm:min-w-0", !isFirst && "pr-1")}>
          <div className={clsx("relative justify-self-end", imageWrapperClassName)}>
            <Image fill src={imageSrc} quality={100} alt={name} className={imageClassName} />
          </div>
        </div>
        <p className={clsx("min-w-22 text-sm sm:min-w-0", !isHomePage && "text-slate-100")}>
          {name}
        </p>
      </FooterLink>
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();

  const isHomePage = pathname === pages.home.path;

  if (isHomePage && siteConfig.showAmbientVideo) return null;

  return (
    <footer
      className={clsx(
        "z-10 w-full py-2",
        !isHomePage && "mt-20 border-t-3 border-t-blue-300 bg-indigo-950",
      )}
    >
      <div
        className={clsx(
          "flex items-start justify-between",
          isHomePage ? "sm:items-end" : "sm:items-center",
          getPageGutterStyle(),
        )}
      >
        <div className="flex justify-start sm:basis-1/3">
          <PresentedByAsics isFooter={!isHomePage} isHomePageFooter={isHomePage} />
        </div>
        <div className={clsx("text-sm sm:basis-1/3")}>
          <HostSchool
            isFirst={true}
            url={urls.schools.woodbridgeHighSchool}
            name={siteConfig.woodbridge}
            imageWrapperClassName="aspect-1143/419 h-6"
            imageSrc={woodbridgeHigh}
            imageClassName="brightness-90"
            isHomePage={isHomePage}
          />
          <div className="-mt-0.5 sm:mt-0">
            <HostSchool
              isFirst={false}
              url={urls.schools.northwoodHighSchool}
              name={siteConfig.northwood}
              imageWrapperClassName="aspect-582/365 h-7"
              imageSrc={northwoodHigh}
              imageClassName={isHomePage ? "invert-85" : "invert-10"}
              isHomePage={isHomePage}
            />
          </div>
        </div>
        <div className="flex justify-end self-center sm:basis-1/3">
          <FooterLink url={urls.athleticNet.irvineTiming}>
            <div
              className={clsx("relative aspect-350/350 h-18 sm:h-20", isHomePage && "contrast-90")}
            >
              <Image fill src={irvineTiming} quality={100} alt="Irvine Timing" />
            </div>
          </FooterLink>
        </div>
      </div>
    </footer>
  );
}
