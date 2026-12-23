"use client";

import { Table } from "@heroui/react";
import Divisions from "@/components/divisions";
import { divisions, heats } from "@/config/races";
import { useMemo, useState } from "react";
import { pages } from "@/config/site";
import StyledSelect from "@/components/styledSelect";
import StyledInput from "@/components/styledInput";
import StyledTableCell from "./styledTableCell";
import DynamicTable, { TableEmptyState } from "./dynamicTable";
import clsx from "clsx";
import { dates } from "@/config/dates";
import { ColumnProps } from "react-aria-components/Table";
import { useDateNow } from "@/hooks/useDateNow";
import { ParticipatingTeamType } from "@/types";

const columns: ColumnProps[] = [
  { id: "name", textValue: "School", width: 280, isRowHeader: true },
  { id: "raceDay", textValue: "Race Day", width: 150 },
  { id: "division", textValue: "Division", width: 80 },
  { id: "varsityHeat", textValue: "Varsity Heat", width: 110 },
  { id: "city", textValue: "City", width: 190 },
  { id: "state", textValue: "State", width: 70 },
];

const divisionOptions = [{ num: 0, numRoman: "0", name: "All" }, ...Object.values(divisions)];
const heatOptions = ["All", ...Object.values(heats)];

function TeamName({ team }: { team: ParticipatingTeamType }) {
  return (
    <>
      {team.name}
      {(team.registrationStatus === "Waitlist" || team.registrationStatus === "Pending Review") && (
        <span
          className={team.registrationStatus === "Waitlist" ? "text-violet-700" : "text-rose-700"}
        >
          {` (${team.registrationStatus})`}
        </span>
      )}
    </>
  );
}

export default function ParticipatingTeamsTable({ teams }: { teams: ParticipatingTeamType[] }) {
  const [divisionFilter, setDivisionFilter] = useState("All");
  const [varsityHeatFilter, setVarsityHeatFilter] = useState("All");
  const [teamFilter, setTeamFilter] = useState("");
  const dateNow = useDateNow();
  const displayDivisionAndVarsityHeat =
    dateNow && dateNow >= dates.participatingTeamsUpdateDateParts.time;

  const tableKey = `${divisionFilter}_${varsityHeatFilter}_${displayDivisionAndVarsityHeat}`;

  const filteredItems = useMemo(
    function () {
      let filteredTeams = [...teams];

      if (divisionFilter !== "All") {
        filteredTeams = filteredTeams.filter((team) => team.division?.name === divisionFilter);
      }

      if (varsityHeatFilter !== "All") {
        filteredTeams = filteredTeams.filter((team) => team.varsityHeat === varsityHeatFilter);
      }

      if (teamFilter) {
        filteredTeams = filteredTeams.filter((team) =>
          team.name.toLowerCase().includes(teamFilter.toLowerCase()),
        );
      }

      return filteredTeams;
    },
    [teams, divisionFilter, varsityHeatFilter, teamFilter],
  );

  const topContent = useMemo(
    function () {
      function onDivisionFilterChange(value: string): void {
        setDivisionFilter(value);
      }
      function onVarsityHeatFilterChange(value: string): void {
        setVarsityHeatFilter(value);
      }
      return (
        <div className="flex flex-col justify-between gap-2 pt-3 sm:flex-row">
          <StyledInput
            placeholder="Filter school..."
            value={teamFilter}
            onValueChange={setTeamFilter}
            textFieldClassName={clsx(displayDivisionAndVarsityHeat && "basis-2/5")}
            fillVertically={true}
            isPrimary={false}
          />
          {displayDivisionAndVarsityHeat && (
            <div className="flex basis-3/5 gap-3">
              <StyledSelect
                selectedKey={divisionFilter}
                onChange={onDivisionFilterChange}
                label="Division"
                options={divisionOptions.map((division) => division.name)}
                isPrimary={false}
              />
              <StyledSelect
                selectedKey={varsityHeatFilter}
                onChange={onVarsityHeatFilterChange}
                label="Varsity Heat"
                options={heatOptions}
                isPrimary={false}
              />
            </div>
          )}
        </div>
      );
    },
    [teamFilter, divisionFilter, varsityHeatFilter, displayDivisionAndVarsityHeat],
  );

  return (
    <DynamicTable
      tableKey={tableKey}
      topContent={topContent}
      columns={columns.filter(
        (column) =>
          displayDivisionAndVarsityHeat ||
          (column.id !== "division" && column.id !== "varsityHeat"),
      )}
      ariaLabel={pages.participatingTeams.menuLabel}
    >
      <Table.Body items={filteredItems} renderEmptyState={() => <TableEmptyState />}>
        {(item) => (
          <Table.Row id={item.id}>
            <StyledTableCell className="truncate">
              <TeamName team={item} />
            </StyledTableCell>
            <StyledTableCell>{item.raceDay}</StyledTableCell>
            {displayDivisionAndVarsityHeat && (
              <>
                <StyledTableCell>
                  <Divisions divisions={item.division ? [item.division] : []} />
                </StyledTableCell>
                <StyledTableCell>{item.varsityHeat}</StyledTableCell>
              </>
            )}
            <StyledTableCell className="truncate">{item.city}</StyledTableCell>
            <StyledTableCell>{item.state}</StyledTableCell>
          </Table.Row>
        )}
      </Table.Body>
    </DynamicTable>
  );
}
