import { people, urls } from "@/config/data";
import { filteredRaces } from "@/config/races";
import { dates } from "@/config/dates";
import clsx from "clsx";
import { pages, siteConfig } from "@/config/site";
import { Metadata } from "next";
import { getParagraphStyle } from "@/styles/styles";
import PageHeader from "@/components/pageHeader";
import List from "@/components/list";
import ParagraphLink from "@/components/paragraphLink";
import Prose from "@/components/prose";

export const metadata: Metadata = {
  title: pages.about.menuLabel,
};

export default function Page() {
  return (
    <>
      <PageHeader>
        <span className="font-bold">Welcome</span> to Woodbridge
      </PageHeader>
      <Prose className={clsx("space-y-4 pt-10", getParagraphStyle(false, true))}>
        <p>
          The {dates.meetStartDateParts.year} {siteConfig.woodbridgeCrossCountryClassic}{" "}
          {siteConfig.presentedByAsics} is scheduled for {dates.meetStartDateParts.monthDayLong}-
          {dates.meetEndDateParts.day}, {dates.meetEndDateParts.year} (
          {dates.meetStartDateParts.dayDescriptionLong}-{dates.meetEndDateParts.dayDescriptionLong}
          ). {dates.meetStartDateParts.dayDescriptionLong} starts at{" "}
          {filteredRaces.fridayRaces[0]?.time}. {dates.meetEndDateParts.dayDescriptionLong} morning
          starts at {filteredRaces.saturdayMorningRaces[0]?.time}.{" "}
          {dates.meetEndDateParts.dayDescriptionLong} night starts at{" "}
          {filteredRaces.saturdayNightNonFeaturedRaces[0]?.time}. It will be held at the{" "}
          {siteConfig.greatPark} in Irvine, California.
        </p>
        <p>
          The {siteConfig.greatPark} is an excellent venue for our meet. The facility provides the
          space for a running course that has a 100-meter-wide starting line, is run on a
          combination of grass, synthetic and paved surfaces, is very visible for the spectators,
          and is very fast (typical {siteConfig.woodbridge}).
        </p>
        <p>
          The spacious {siteConfig.greatPark} will accommodate the spectator parking, the loading
          and unloading of athletes, provide amenities such as the {siteConfig.greatPark} Balloon
          rides, Merry-go-Round rides, concessions for food and drinks, exhibits for running-related
          apparel and footwear, ample bathrooms, etc. Everyone will enjoy a great experience.
        </p>
        <p>
          Red and White divisions will run on {dates.meetStartDateParts.dayDescriptionLong}. Blue,
          Gold, and Green divisions will run on {dates.meetEndDateParts.dayDescriptionLong}.
          Divisions are based on school size (White, Red, Gold, Blue is the order from small to
          large), team strength (White to Blue is the order) and coach&apos;s/team travel plan
          requests. Green is the overflow division to accommodate additional teams.
        </p>
        <p>
          The staff of this well-organized/festive meet are committed to continue to work very hard
          in order to provide an enjoyable and positive experience for the coaches, athletes and
          families. Here is a summary of the meet features:
        </p>
        <List isOrdered={false}>
          <li>
            The meet is staged under ideal weather conditions and under the lights. The late
            afternoon cool breeze and evening temperatures will give your athletes a
            once-in-a-lifetime opportunity to experience the excitement of night racing in cross
            country while also avoiding the very hot {dates.meetStartDateParts.monthLong} weather.
          </li>
          <li>
            The meet brings together the top teams and individuals from multiple states for the
            ultimate in early-season competition. Year after year, this meet consistently draws many
            of the top ranked teams and individuals in California and the nation.
          </li>
          <li>
            The meet will be timed using the FinishLynx camera system that is integrated with the
            RFID bib-chip system.
          </li>
          <li>
            The meet will have real-time results at{" "}
            <ParagraphLink isExternal href={urls.athleticNet.altheticLIVEMeet}>
              {siteConfig.athleticLIVE}
            </ParagraphLink>{" "}
            for teams and individuals at the 1-mile, 2-mile, and end of race marks.
          </li>
          <li>
            <ParagraphLink isExternal href={urls.athleticNet.runnerSpaceMeet}>
              {siteConfig.runnerSpace}
            </ParagraphLink>{" "}
            will live-stream (entirely) each race.
          </li>
          <li>
            Finish-line results (as they happen) will be displayed on a jumbo display board at the
            finish line area.
          </li>
          <li>
            The meet will distribute 4,800 individual medals and 2,016 team patches (6 sets of
            patches per race, 7 patches per set).
          </li>
        </List>
        <p>
          Please check back regularly to this website for all the latest news and announcements
          relating to the meet.
        </p>
        <p>
          Thank you for adding the {siteConfig.woodbridgeCrossCountryClassic}{" "}
          {siteConfig.presentedByAsics} to your {dates.meetStartDateParts.year} schedule! See you in
          the Fall!
        </p>
        <p>
          For more information on how your participation in our meet can be made most enjoyable,
          please <ParagraphLink href={pages.contact.path}>{pages.contact.menuLabel}</ParagraphLink>{" "}
          us.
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
