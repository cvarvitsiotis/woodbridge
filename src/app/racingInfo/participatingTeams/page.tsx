import { Metadata } from "next";
import { pages } from "@/config/site";
import ParticipatingTeamsTable from "@/components/participatingTeamsTable";
import PageHeader from "@/components/pageHeader";
import { dates } from "@/config/dates";
import { getParagraphStyle } from "@/styles/styles";
import clsx from "clsx";
import StyledAlert from "@/components/styledAlert";
import { getDateNow } from "@/utils/getDateNow";
import { getParticipatingTeams } from "@/utils/getParticipatingTeams";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: pages.participatingTeams.menuLabel,
};

function Alerts({ children }: { children: ReactNode }) {
  return <div className="space-y-4 pt-6">{children}</div>;
}

function AlertMessage({
  children,
  status = "accent",
}: {
  children: ReactNode;
  status?: "accent" | "warning";
}) {
  return (
    <StyledAlert
      className="mx-auto w-fit"
      status={status}
      includeIndicator={false}
      isBaseSize={false}
    >
      {children}
    </StyledAlert>
  );
}

function ParticipatingTeamsPage({ children }: { children: ReactNode }) {
  return (
    <>
      <PageHeader>
        Participating <span className="font-bold">Teams</span>
      </PageHeader>
      {children}
    </>
  );
}

export default async function Page() {
  const dateNow = await getDateNow();

  if (dateNow < dates.teamRegistrationStartDateParts.time) {
    return (
      <ParticipatingTeamsPage>
        <div className={clsx("pt-8 text-center sm:pt-10", getParagraphStyle(true))}>
          <p>
            No teams yet. Registration opens on {dates.teamRegistrationStartDateParts.monthDayLong}.
          </p>
        </div>
      </ParticipatingTeamsPage>
    );
  }

  const { teams, warning } = await getParticipatingTeams();

  if (!teams?.length) {
    return (
      <ParticipatingTeamsPage>
        <Alerts>
          <AlertMessage status="warning">{warning ?? "No teams yet"}</AlertMessage>
        </Alerts>
      </ParticipatingTeamsPage>
    );
  }

  return (
    <ParticipatingTeamsPage>
      <Alerts>
        {warning && <AlertMessage status="warning">{warning}</AlertMessage>}
        {dateNow < dates.participatingTeamsUpdateDateParts.time && (
          <AlertMessage>
            {`Division and Varsity Heat will be added ${dates.participatingTeamsUpdateDateParts.monthDayLong}`}
          </AlertMessage>
        )}
      </Alerts>
      <ParticipatingTeamsTable teams={teams} />
    </ParticipatingTeamsPage>
  );
}
