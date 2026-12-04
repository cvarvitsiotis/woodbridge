import { AsicsLogo } from "@/components/icons";
import { urls } from "@/config/data";
import clsx from "clsx";
import { Metadata } from "next";
import { pages, siteConfig } from "@/config/site";
import { ReactNode } from "react";
import { getParagraphStyle } from "@/styles/styles";
import PageHeader from "@/components/pageHeader";
import Image from "next/image";
import athletic from "@/../public/images/athletic.png";
import BaseLink from "@/components/baseLink";
import irvineTiming from "@/../public/images/irvine-timing.webp";
import greatPark from "@/../public/images/great-park.png";

export const metadata: Metadata = {
  title: pages.partners.menuLabel,
};

function Sponsor({
  url,
  motto,
  ariaLabel,
  children,
}: {
  url: string;
  motto: string;
  ariaLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="grid items-center justify-center gap-x-2 gap-y-2 pt-12 md:auto-cols-fr md:grid-flow-col">
      <div className="justify-self-center rounded-4xl md:justify-self-auto">
        <BaseLink isExternal href={url} aria-label={`Visit ${ariaLabel}`}>
          {children}
        </BaseLink>
      </div>
      <p
        className={clsx(
          "justify-self-center md:justify-self-auto",
          getParagraphStyle(false, false),
        )}
      >
        {motto}
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader>
        Meet <span className="font-bold">Partners</span>
      </PageHeader>
      <p className={clsx("pt-8 text-center sm:pt-10", getParagraphStyle(true))}>
        Our partners make this great meet possible.
      </p>
      <div className="mx-auto max-w-xl">
        <Sponsor
          url={urls.partners.asics}
          motto="sound mind, sound body"
          ariaLabel="ASICS"
        >
          <AsicsLogo height="h-16" />
        </Sponsor>
        <Sponsor
          url={urls.partners.athletic}
          motto="The digital hub for the running community"
          ariaLabel={siteConfig.athleticNet}
        >
          <div className="relative aspect-8977/2235 h-15">
            <Image fill src={athletic} quality={100} alt="" />
          </div>
        </Sponsor>
        <Sponsor
          url={urls.athleticNet.irvineTiming}
          motto="Measure the moment"
          ariaLabel="Irvine Timing"
        >
          <div className="relative aspect-350/350 h-32 contrast-75">
            <Image fill src={irvineTiming} quality={100} alt="" />
          </div>
        </Sponsor>
        <Sponsor
          url={urls.partners.greatPark}
          motto="Grounded in history, driven by community"
          ariaLabel={siteConfig.greatPark}
        >
          <div className="relative aspect-3600/3600 h-32">
            <Image fill src={greatPark} quality={100} alt="" />
          </div>
        </Sponsor>
      </div>
    </>
  );
}
