import { dates } from "@/config/dates";
import { filteredRaces } from "@/config/races";
import clsx from "clsx";
import { Metadata } from "next";
import { pages, siteConfig } from "@/config/site";
import { getParagraphStyle } from "@/styles/styles";
import PageHeader from "@/components/pageHeader";
import List from "@/components/list";
import { people } from "@/config/data";
import ParagraphLink from "@/components/paragraphLink";
import Prose from "@/components/prose";
import { getDateNow } from "@/utils/getDateNow";

export const metadata: Metadata = {
  title: pages.coachesIntro.menuLabel,
};

export default async function Page() {
  const dateNow = await getDateNow();

  return (
    <>
      <PageHeader>
        <span className="font-bold">Coaches</span> Intro
      </PageHeader>
      <Prose className={clsx("space-y-4 pt-10", getParagraphStyle())}>
        <p>Dear Cross Country Coaches,</p>
        <p>
          Welcome to the {dates.meetAge}
          <sup>{dates.meetAgeOrdinal}</sup> Annual {siteConfig.woodbridgeCrossCountryClassic}{" "}
          {siteConfig.presentedByAsics}!
        </p>
        <p>
          The meet will be contested on {dates.meetStartDateParts.monthDayLong}-
          {dates.meetEndDateParts.day}, {dates.meetEndDateParts.year} (
          {dates.meetStartDateParts.dayDescriptionLong}-{dates.meetEndDateParts.dayDescriptionLong}
          ). {dates.meetStartDateParts.dayDescriptionLong} starts at{" "}
          {filteredRaces.fridayRaces[0]?.time} (Red and White divisions).{" "}
          {dates.meetEndDateParts.dayDescriptionLong} morning starts at{" "}
          {filteredRaces.saturdayMorningRaces[0]?.time} (Green division).{" "}
          {dates.meetEndDateParts.dayDescriptionLong} night starts at{" "}
          {filteredRaces.saturdayNightNonFeaturedRaces[0]?.time} (Blue and Gold divisions).
        </p>
        {dateNow >= dates.teamRegistrationWaitingListOnlyStartDateParts.time ? (
          <p>
            TEAM registration is now FULL for the {dates.meetStartDateParts.year}{" "}
            {siteConfig.woodbridgeCrossCountryClassic}.
          </p>
        ) : (
          <p>
            TEAM registration opens on{" "}
            {dates.teamRegistrationStartDateParts.dayDescriptionMonthDayYearLong}.
          </p>
        )}
        <p>
          Please note and share the following information with the other coaches in your school:
        </p>
        <List isOrdered={true}>
          <li>
            Your team is assigned a division per the{" "}
            <ParagraphLink href={pages.participatingTeams.path}>
              {pages.participatingTeams.menuLabel}
            </ParagraphLink>{" "}
            page. Please find your division&apos;s races on the{" "}
            <ParagraphLink href={pages.schedule.path}>{pages.schedule.menuLabel}</ParagraphLink>{" "}
            page.
          </li>
          <li>
            If you have changed your mind about attending the meet, please let us know of this
            decision immediately. A $100 cancellation fee will be expected if we are notified after{" "}
            {dates.teamRegistrationCancellationDeadlineDateParts.monthDayLong}.
          </li>
          <li>
            ATHLETE registration will be through {siteConfig.athleticNet}. For more information, go
            to the{" "}
            <ParagraphLink href={pages.registration.path}>
              {pages.registration.menuLabel}
            </ParagraphLink>{" "}
            page. The athletes need to be registered by{" "}
            {dates.athleteRegistrationEndDateParts.dayDescriptionMonthDayYearLong}.
          </li>
          <li>
            Please register those athletes that have a chance to be in our meet. It would be helpful
            if you drop those that will not compete from your class roster. Bib numbers are
            expensive and preparing them for athletes that will not compete but are on your roster
            is time-consuming. You can always make adjustments to your roster up to the registration
            deadline and you also can add new runners at the meet on race day for a fee.
          </li>
          <li>
            The NOVICE races require a fee like all other races. They are designed to boys and girls
            that run 24 minutes or slower a more meaningful experience by competing against those
            with similar abilities. They also serve to reduce congestion in the regular races. And,
            we keep the clocks running longer than regular races, so every athlete gets their time
            recorded. There are no individual or team awards for the NOVICE races.
          </li>
          <li>
            Bring the ENTRY FEE to the checkin table at our meet. If mailing it, do so by{" "}
            {dates.entryFeeMailDateParts.monthDayLong} so that we have it by race day. Refer to{" "}
            <ParagraphLink href={pages.entryFees.path}>{pages.entryFees.menuLabel}</ParagraphLink>{" "}
            for more details.
          </li>
          <li>
            The Sweepstakes (top 25 teams) and Rated (teams 26-55) selections will be announced by
            Rich Gonzalez on {dates.featuredEntriesPublishDateParts.monthDayLong} and posted to the{" "}
            <ParagraphLink href={pages.featuredEntries.path}>
              {pages.featuredEntries.menuLabel}
            </ParagraphLink>{" "}
            page. If you have a team that you would like for Rich to consider, please{" "}
            <ParagraphLink href={pages.contact.path}>{pages.contact.menuLabel}</ParagraphLink> us.
          </li>
        </List>
        <p>
          Best wishes for a successful track and field season next year. We hope that your athletes
          will enjoy our meet!
        </p>
        <div>
          <p>{people.bryan}</p>
          <p>{people.louie}</p>
          <p>{siteConfig.woodbridgeHighSchoolCrossCountry}</p>
        </div>
      </Prose>
    </>
  );
}
