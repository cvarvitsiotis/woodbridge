"use client";

import { ReactNode } from "react";
import clsx from "clsx";
import { pageParents, pages, siteConfig } from "@/config/site";
import { CalendarIcon } from "@/components/icons";
import { dates } from "@/config/dates";
import PresentedByAsics from "@/components/presentedByAsics";
import BaseLink from "@/components/baseLink";
import ButtonLink from "@/components/buttonLink";
import StyledAlert from "@/components/styledAlert";
import { DropdownItemIcon } from "@/components/navbarDropdown";
import { PageType } from "@/types";
import { Modal } from "@heroui/react";
import StyledButton from "@/components/styledButton";
import Image from "next/image";
import { getParagraphStyle } from "@/styles/styles";
import ParagraphLink from "@/components/paragraphLink";
import { useDateNow } from "@/hooks/useDateNow";

function SingleAlertMessage() {
  const dateNow = useDateNow();

  if (!dateNow || dateNow < dates.teamRegistrationStartDateParts.time) {
    return <NextYearRegistrationAlertMessage />;
  }
  if (dateNow < dates.teamRegistrationSaturdayMorningOnlyStartDateParts.time) {
    return <FullRegistrationAlertMessage />;
  }
  if (dateNow < dates.teamRegistrationWaitingListOnlyStartDateParts.time) {
    return <SaturdayMorningOnlyRegistrationAlertMessage />;
  }
  if (dateNow <= dates.preOrderTShirtsEndDateParts.time) {
    return <PreOrderTShirtsAlertMessage />;
  }
  if (dateNow <= dates.meetEndDateParts.time) {
    return <ParkingAndDirectionsAlertMessage />;
  }
  return <ThankYouAlertMessage />;
}

function NextYearRegistrationAlertMessage() {
  return (
    <AlertMessage>
      <div>We&apos;ll see you next Fall on {dates.meetStartToEndDateShort}.</div>
      <div>
        <AlertMessageLink href={pages.registration.path} text="Register" /> early (starting{" "}
        {dates.teamRegistrationStartDateParts.monthDayShort}) as space is limited.
      </div>
    </AlertMessage>
  );
}

function FullRegistrationAlertMessage() {
  return (
    <AlertMessage>
      <AlertMessageLink href={pages.registration.path} text="Register" /> early (starting{" "}
      {dates.teamRegistrationStartDateParts.monthDayShort}) as space is limited.
    </AlertMessage>
  );
}

function SaturdayMorningOnlyRegistrationAlertMessage() {
  return (
    <AlertMessage>
      Registration is almost full. <AlertMessageLink href={pages.registration.path} text="Enter" />{" "}
      your team soon.
    </AlertMessage>
  );
}

function PreOrderTShirtsAlertMessage() {
  return (
    <AlertMessage>
      Coaches, you can{" "}
      <AlertMessageLink href={pages.preOrderTShirts.path} text="pre-order T-Shirts" /> for your team
      until {dates.preOrderTShirtsEndDateParts.dayDescriptionMonthDayShort}.
    </AlertMessage>
  );
}

function ParkingAndDirectionsAlertMessage() {
  return (
    <AlertMessage>
      Read about{" "}
      <AlertMessageLink
        href={pages.parkingAndDirections.path}
        text={pages.parkingAndDirections.menuLabel}
      />{" "}
      to avoid 30-min gridlock and buy your parking pass.
    </AlertMessage>
  );
}

function ThankYouAlertMessage() {
  return (
    <AlertMessage>
      Thank you, <span className="font-semibold">runners</span>,{" "}
      <span className="font-semibold">spectators</span>, and{" "}
      <span className="font-semibold">coaches</span> for a great meet. Good luck this season!
    </AlertMessage>
  );
}

function AlertMessage({ children }: { children: ReactNode }) {
  return (
    <div
      className={clsx(
        siteConfig.showAmbientVideo && "text-white",
        siteConfig.showAmbientVideo && "not-short:md:text-lg",
      )}
    >
      {children}
    </div>
  );
}

function AlertMessageLink({ href, text }: { href: string; text: string }) {
  return (
    <ParagraphLink
      href={href}
      inheritTypography
      className={clsx(
        "font-semibold",
        siteConfig.showAmbientVideo ? "text-white" : "text-warning-soft-foreground",
        siteConfig.showAmbientVideo && "not-short:md:text-lg",
      )}
    >
      {text}
    </ParagraphLink>
  );
}

function AlertMessages() {
  return (
    <div className="z-10 mx-auto">
      {siteConfig.showAmbientVideo ? (
        <div className="text-center">
          <SingleAlertMessage />
        </div>
      ) : (
        <StyledAlert
          status="warning"
          includeIndicator={false}
          isBaseSize={false}
          className="mt-2 py-2"
        >
          <SingleAlertMessage />
        </StyledAlert>
      )}
    </div>
  );
}

function SpacerforAlertMessage() {
  return <div className="sm:min-h-[5dvh]" />;
}

function AmbientVideo() {
  return (
    <div className="absolute inset-0 h-full w-full bg-gray-600">
      <video
        playsInline
        autoPlay
        muted
        loop
        poster="/images/woodbridge-ambient-thumbnail.jpg"
        src="/videos/woodbridge-ambient.mp4"
        className="h-full w-full object-cover opacity-70 portrait:object-[30%_center] landscape:object-center"
      >
        Browser does not support video
      </video>
    </div>
  );
}

function CamelCapClassic({ children }: { children: ReactNode }) {
  return (
    <span
      className={clsx(
        "inline-block",
        siteConfig.showAmbientVideo
          ? "text-2xl font-semibold tracking-tighter text-white first-letter:text-3xl not-short:md:text-3xl not-short:md:first-letter:text-4xl"
          : "text-xl font-light first-letter:text-2xl",
      )}
    >
      {children}
    </span>
  );
}

function CTAButtons() {
  const dateNow = useDateNow();
  const isAthleteRegistrationClosed = dateNow && dateNow > dates.athleteRegistrationEndDateParts.time;
  const isMeetStarted = dateNow && dateNow > dates.meetStartDateParts.time;
  const isMeetEnded = dateNow && dateNow > dates.meetEndDateParts.time;

  return (
    <div
      className={clsx(
        "z-10 flex gap-3",
        siteConfig.showAmbientVideo ? "mt-20 not-short:mt-30" : "mt-16 sm:mt-20",
      )}
    >
      {isMeetStarted ? (
        <PrimaryCTAButton page={pages.raceResults} label={pageParents.results} />
      ) : isAthleteRegistrationClosed ? (
        <PrimaryCTAButton page={pages.courseAerialTour} label={pages.courseAerialTour.menuLabel} />
      ) : (
        <PrimaryCTAButton page={pages.registration} label="Register" />
      )}

      {isMeetEnded ? (
        <HighlightsCTAButton />
      ) : isAthleteRegistrationClosed ? (
        <SecondaryCTAButton page={pages.schedule} label={pages.schedule.menuLabel} />
      ) : (
        <SecondaryCTAButton page={pages.about} label={pages.about.menuLabel} />
      )}
    </div>
  );
}

function PrimaryCTAButton({ page, label }: { page: PageType; label: string }) {
  return (
    <ButtonLink href={page.path} variant="primary" size="lg">
      <DropdownItemIcon page={page} />
      {label}
    </ButtonLink>
  );
}

function SecondaryCTAButton({ page, label }: { page: PageType; label: string }) {
  return (
    <ButtonLink
      href={page.path}
      variant={siteConfig.showAmbientVideo ? "secondary" : "outline"}
      size="lg"
      className={clsx(siteConfig.showAmbientVideo && "bg-yellow-100 text-zinc-600")}
      customVariantColor={!siteConfig.showAmbientVideo ? "ghostSecondary" : undefined}
    >
      <DropdownItemIcon page={page} />
      {label}
    </ButtonLink>
  );
}

function HighlightsCTAButton() {
  return (
    <Modal>
      <StyledButton
        variant={siteConfig.showAmbientVideo ? "secondary" : "outline"}
        size="lg"
        className={clsx(siteConfig.showAmbientVideo && "bg-yellow-100 text-zinc-600")}
        customVariantColor={!siteConfig.showAmbientVideo ? "ghostSecondary" : undefined}
      >
        <DropdownItemIcon page={pages.about} />
        Weekend Highlights
      </StyledButton>
      <Modal.Backdrop>
        <Modal.Container size="md" placement="top" scroll="inside">
          <Modal.Dialog className="bg-surface">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-center text-xl font-semibold">
                Weekend Highlights
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="mt-8 space-y-8 text-base text-foreground">
              <YouTubeLinkAndDescription videoId="karGxuX56yY" description="Girls Sweepstakes" />
              <YouTubeLinkAndDescription videoId="-s5vcLtg-lQ" description="Boys Sweepstakes" />
              <YouTubeLinkAndDescription
                videoId="1fT3kE_5X6A"
                description="Recap by Rich Gonzalez of PrepCalTrack"
              />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

function YouTubeLinkAndDescription({
  videoId,
  description,
}: {
  videoId: string;
  description: string;
}) {
  return (
    <div className="flex items-center justify-start gap-4">
      <YouTubeLink videoId={videoId} description={description} />
      <div className={getParagraphStyle()}>{description}</div>
    </div>
  );
}

function YouTubeLink({ videoId, description }: { videoId: string; description: string }) {
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <BaseLink
      isExternal
      href={videoUrl}
      className="group relative block aspect-video w-full max-w-38 cursor-pointer overflow-hidden rounded-lg bg-black shadow-md transition-all hover:shadow-lg"
    >
      <Image
        fill
        src={thumbnailUrl}
        quality={100}
        alt={description}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        priority={false}
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20">
        <div className="relative flex h-10 w-14 items-center justify-center rounded-xl bg-neutral-900/80 shadow-md transition-all duration-200 group-hover:scale-110 group-hover:bg-red-600">
          <div className="ml-0.5 h-0 w-0 border-y-[6px] border-l-11 border-y-transparent border-l-white" />
        </div>
      </div>
    </BaseLink>
  );
}

export default function Home() {
  return (
    <>
      <AlertMessages />

      {siteConfig.showAmbientVideo && <AmbientVideo />}

      <div className="relative flex grow flex-col items-center justify-center">
        <SpacerforAlertMessage />

        {!siteConfig.showAmbientVideo && (
          <div className="absolute h-full w-full bg-[radial-gradient(#220b592d_1px,transparent_2px)] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] bg-size-[25px_25px]" />
        )}

        <div className="z-10 text-center">
          {!siteConfig.showAmbientVideo && (
            <>
              <div className="font-serif text-4xl font-light tracking-tight md:text-5xl">
                Kick off the season
              </div>
              <div className="flex w-full items-center justify-center">
                <span className="absolute mx-auto box-content flex w-fit border bg-linear-to-r from-pink-500 via-indigo-500 to-green-500 bg-clip-text text-center text-5xl font-extrabold tracking-tight text-transparent blur-xl select-none md:text-7xl">
                  Under the Lights
                </span>
                <div className="relative top-0 flex h-auto w-fit items-center justify-center bg-linear-to-r from-pink-500 via-indigo-500 to-green-500 bg-clip-text py-2 text-center text-5xl font-extrabold tracking-tight text-transparent select-auto md:text-7xl">
                  Under the Lights
                </div>
              </div>
            </>
          )}
          <div
            className={clsx(
              "font-serif",
              siteConfig.showAmbientVideo
                ? "text-6xl/12 font-medium tracking-tighter text-yellow-100"
                : "pt-2 text-4xl font-light tracking-tight md:text-5xl",
              siteConfig.showAmbientVideo && "not-short:md:text-7xl/14",
            )}
          >
            The road to championships
          </div>
        </div>

        <div
          className={clsx(
            "z-10",
            siteConfig.showAmbientVideo ? "mt-20" : "mt-10 space-y-1",
            siteConfig.showAmbientVideo && "not-short:sm:mt-30",
          )}
        >
          <h1
            className={clsx(
              "flex flex-col items-center -space-y-1",
              siteConfig.showAmbientVideo &&
                "short:md:flex-row short:md:items-baseline not-short:lg:flex-row not-short:lg:items-baseline",
            )}
          >
            <div
              className={clsx(
                siteConfig.showAmbientVideo
                  ? "text-5xl font-black tracking-tight text-rose-300"
                  : "text-3xl font-bold tracking-tighter text-indigo-950",
                siteConfig.showAmbientVideo && "not-short:md:text-6xl",
              )}
            >
              {siteConfig.woodbridge}
            </div>
            <div>
              <span className="hidden sm:inline">&nbsp;</span>
              <CamelCapClassic>CROSS</CamelCapClassic> <CamelCapClassic>COUNTRY</CamelCapClassic>{" "}
              <CamelCapClassic>CLASSIC</CamelCapClassic>
            </div>
          </h1>

          <div className={clsx(!siteConfig.showAmbientVideo && "mt-3")}>
            <PresentedByAsics isHomePage={siteConfig.showAmbientVideo} />
          </div>
        </div>

        <CTAButtons />

        <div
          className={clsx(
            "flex flex-col items-center",
            siteConfig.showAmbientVideo
              ? "mt-8 text-lg font-semibold text-white short:mb-8 not-short:md:text-xl"
              : "mt-12 text-zinc-600 md:mt-20",
          )}
        >
          <p>
            {dates.meetAge}
            <sup>{dates.meetAgeOrdinal}</sup> Annual{" "}
          </p>
          <div className="-mt-2 flex items-center justify-center gap-1">
            <CalendarIcon />
            <div>{dates.meetStartToEndDateShortWithDays}</div>
          </div>
        </div>
      </div>
    </>
  );
}
