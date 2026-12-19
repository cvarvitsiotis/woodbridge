import { Metadata } from "next";
import { pages } from "@/config/site";
import ParticipatingTeamsTable from "@/components/participatingTeamsTable";
import PageHeader from "@/components/pageHeader";
import { dates } from "@/config/dates";
import { getParagraphStyle } from "@/styles/styles";
import clsx from "clsx";
import StyledAlert from "@/components/styledAlert";
import { getDateNow } from "@/utils/getDateNow";

export const metadata: Metadata = {
  title: pages.participatingTeams.menuLabel,
};

function AlertMessage() {
  return (
    <div className="mx-auto pt-6">
      <StyledAlert status="accent" includeIndicator={false} isBaseSize={false}>
        {`Division and Varsity Heat will be added ${dates.participatingTeamsUpdateDateParts.monthDayLong}`}
      </StyledAlert>
    </div>
  );
}

export default async function Page() {
  const dateNow = await getDateNow();

  return (
    <>
      <PageHeader>
        Participating <span className="font-bold">Teams</span>
      </PageHeader>
      {dateNow < dates.participatingTeamsPublishDateParts.time ? (
        <div className={clsx("pt-8 text-center sm:pt-10", getParagraphStyle(true))}>
          <p>Teams will be posted soon.</p>
        </div>
      ) : (
        <>
          {dateNow < dates.participatingTeamsUpdateDateParts.time && <AlertMessage />}
          <ParticipatingTeamsTable />
        </>
      )}
    </>
  );
}
