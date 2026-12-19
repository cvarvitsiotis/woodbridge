import { Metadata } from "next";
import { pages } from "@/config/site";
import PageHeader from "@/components/pageHeader";
import { getParagraphStyle } from "@/styles/styles";
import { urls } from "@/config/data";
import Image from "next/image";
import woodbridgeTShirt from "@/../public/images/woodbridge-tshirt.jpg";
import clsx from "clsx";
import List from "@/components/list";
import { dates } from "@/config/dates";
import ParagraphLink from "@/components/paragraphLink";
import Prose from "@/components/prose";
import { getDateNow } from "@/utils/getDateNow";

export const metadata: Metadata = {
  title: pages.preOrderTShirts.menuLabel,
};

export default async function Page() {
  const dateNow = await getDateNow();

  return (
    <>
      <PageHeader>
        <span className="font-bold">Pre-Order</span> T-Shirts
      </PageHeader>
      <Prose className={clsx("space-y-4 pt-10", getParagraphStyle())}>
        <p>
          Every year, T-Shirts sell out and some athletes/families miss out on this unique souvenir.
          By pre-ordering T-Shirts for your team, you ensure that everyone gets the size they want
          without the hassle of waiting in long lines.
        </p>
        {dateNow > dates.preOrderTShirtsEndDateParts.time ? (
          <p>
            The deadline to pre-order T-Shirts has passed. Head to the ASICS booth to purchase them
            in-person.
          </p>
        ) : dateNow < dates.preOrderTShirtsStartDateParts.time ? (
          <p>We will publish the pre-order link here closer to the meet.</p>
        ) : (
          <>
            <p>To pre-order...</p>
            <List isOrdered={false}>
              <li>
                Have someone enter the count of each size that your team needs using the{" "}
                <ParagraphLink isExternal href={urls.other.preOrderTShirts}>
                  T-Shirt Pre-Order Form
                </ParagraphLink>{" "}
                by {dates.preOrderTShirtsEndDateParts.dayDescriptionMonthDayShort}
              </li>
              <li>Collect $30 from each athlete</li>
              <li>
                On race day, proceed to the ASICS booth to pay the total (cash or card) and pick up
                your bundle
              </li>
            </List>
          </>
        )}
      </Prose>
      {dateNow >= dates.preOrderTShirtsStartDateParts.time && (
        <div className="pt-10">
          <div className="relative mx-auto aspect-2835/3440 w-64 max-w-full sm:w-96">
            <Image
              fill
              src={woodbridgeTShirt}
              quality={100}
              placeholder="blur"
              alt="Woodbridge T-Shirt"
              className="rounded-lg object-contain shadow-lg"
            />
          </div>
        </div>
      )}
    </>
  );
}
