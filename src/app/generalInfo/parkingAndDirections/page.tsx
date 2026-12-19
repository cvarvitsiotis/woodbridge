import { Metadata } from "next";
import { pages } from "@/config/site";
import ParkingAndDirections from "@/components/parkingAndDirections";
import PageHeader from "@/components/pageHeader";
import { getDateNow } from "@/utils/getDateNow";

export const metadata: Metadata = {
  title: pages.parkingAndDirections.menuLabel,
};

export default async function Page() {
  const dateNow = await getDateNow();

  return (
    <>
      <PageHeader>
        <span className="font-bold">Parking</span> & <span className="font-bold">Directions</span>
      </PageHeader>
      <ParkingAndDirections dateNow={dateNow} />
    </>
  );
}
