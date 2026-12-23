import "server-only";

import { divisions, heats } from "@/config/races";
import { ParticipatingTeamsData, ParticipatingTeamType } from "@/types";
import { getDateParts } from "@/utils/date";

const fieldHeaders = {
  status: "Status",
  divisionHeat: "Division - Heat",
  name: "School Name",
  raceDay: "Preferred Day",
  city: "City",
  state: "State",
} as const;

type ParticipatingTeamField = keyof typeof fieldHeaders;

let lastSuccessfulData:
  | {
      teams: ParticipatingTeamType[];
      retrievedAt: Date;
    }
  | undefined;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeHeader(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function cellText(value: unknown, rowNumber: number, field: string): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value !== "string" && typeof value !== "number") {
    throw new Error(`Invalid ${field} value on row ${rowNumber}.`);
  }

  const text = String(value).trim();

  if (text.startsWith("#")) {
    throw new Error(`The ${field} formula failed on row ${rowNumber}.`);
  }

  return text;
}

function findColumn(headers: string[], field: ParticipatingTeamField): number {
  const expectedHeader = normalizeHeader(fieldHeaders[field]);
  const matches = headers
    .map((header, index) => (normalizeHeader(header) === expectedHeader ? index : -1))
    .filter((index) => index >= 0);

  if (matches.length === 0) {
    throw new Error(`The sheet is missing the ${field} column.`);
  }

  if (matches.length > 1) {
    throw new Error(`The sheet has more than one ${field} column.`);
  }

  return matches[0];
}

function parseDivision(value: string, rowNumber: number) {
  if (!value) {
    return undefined;
  }

  const normalizedValue = normalizeHeader(value);
  const division = Object.values(divisions).find(
    (candidate) => normalizeHeader(candidate.name) === normalizedValue,
  );

  if (!division) {
    throw new Error(`Invalid division on row ${rowNumber}.`);
  }

  return division;
}

function parseVarsityHeat(value: string, rowNumber: number): string | undefined {
  if (!value) {
    return undefined;
  }

  const normalizedValue = normalizeHeader(value);
  const heat = Object.values(heats).find(
    (candidate) => normalizeHeader(candidate) === normalizedValue,
  );

  if (!heat) {
    throw new Error(`Invalid varsity heat on row ${rowNumber}.`);
  }

  return heat;
}

function parseDivisionHeat(value: string, rowNumber: number) {
  if (!value) {
    return {};
  }

  const parts = value.split("-").map((part) => part.trim());

  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new Error(`Invalid division and varsity heat on row ${rowNumber}.`);
  }

  return {
    division: parseDivision(parts[0], rowNumber),
    varsityHeat: parseVarsityHeat(parts[1], rowNumber),
  };
}

function parseRegistrationStatus(
  value: string,
  rowNumber: number,
): NonNullable<ParticipatingTeamType["registrationStatus"]> {
  if (value === "Accepted" || value === "Waitlist" || value === "Pending Review") {
    return value;
  }

  throw new Error(`Invalid status on row ${rowNumber}.`);
}

function parseParticipatingTeamRows(values: unknown): ParticipatingTeamType[] {
  if (!Array.isArray(values)) {
    throw new Error("Google Sheets returned an invalid values response.");
  }

  if (values.length === 0) {
    return [];
  }

  if (!Array.isArray(values[0])) {
    throw new Error("The configured Google Sheets range has no data rows.");
  }

  const headers = values[0].map((value, index) => cellText(value, 1, `header ${index + 1}`));
  const columns = Object.fromEntries(
    Object.keys(fieldHeaders).map((field) => [
      field,
      findColumn(headers, field as ParticipatingTeamField),
    ]),
  ) as Record<ParticipatingTeamField, number>;

  const teams = values.slice(1).flatMap((row, rowIndex): ParticipatingTeamType[] => {
    const rowNumber = rowIndex + 2;

    if (
      !Array.isArray(row) ||
      row.every((value) => value === null || value === undefined || String(value).trim() === "")
    ) {
      return [];
    }

    const registrationStatus = parseRegistrationStatus(
      cellText(row[columns.status], rowNumber, "status"),
      rowNumber,
    );
    const divisionHeat = parseDivisionHeat(
      cellText(row[columns.divisionHeat], rowNumber, "division and varsity heat"),
      rowNumber,
    );
    const name = cellText(row[columns.name], rowNumber, "school");
    const raceDay = cellText(row[columns.raceDay], rowNumber, "race day");
    const city = cellText(row[columns.city], rowNumber, "city");
    const state = cellText(row[columns.state], rowNumber, "state").toUpperCase();
    const missingFields = [
      !name && "school",
      !raceDay && "race day",
      !city && "city",
      !state && "state",
    ].filter(Boolean);

    if (missingFields.length > 0) {
      throw new Error(`Missing ${missingFields.join(", ")} on row ${rowNumber}.`);
    }

    return [
      {
        id: rowNumber,
        name,
        raceDay,
        division: divisionHeat.division,
        varsityHeat: divisionHeat.varsityHeat,
        registrationStatus,
        city,
        state,
      },
    ];
  });

  return teams.sort((a, b) => a.name.localeCompare(b.name));
}

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is not configured.`);
  }

  return value;
}

function getSpreadsheetId(): string {
  const reference = requiredEnvironmentVariable("GOOGLE_SHEETS_SPREADSHEET_ID");
  const match = reference.match(/\/spreadsheets\/d\/([^/?#]+)/);

  return match ? decodeURIComponent(match[1]) : reference;
}

async function getGoogleSheetValues(): Promise<unknown> {
  const spreadsheetId = encodeURIComponent(getSpreadsheetId());
  const range = encodeURIComponent(requiredEnvironmentVariable("GOOGLE_SHEETS_RANGE"));
  const apiKey = requiredEnvironmentVariable("GOOGLE_SHEETS_API_KEY");
  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`,
  );

  url.searchParams.set("key", apiKey);
  url.searchParams.set("majorDimension", "ROWS");
  url.searchParams.set("valueRenderOption", "FORMATTED_VALUE");

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Google Sheets request failed with status ${response.status}.`);
  }

  const payload: unknown = await response.json();

  if (!isRecord(payload) || (payload.values !== undefined && !Array.isArray(payload.values))) {
    throw new Error("Google Sheets returned an invalid values response.");
  }

  return payload.values ?? [];
}

export async function getParticipatingTeams(): Promise<ParticipatingTeamsData> {
  try {
    const teams = parseParticipatingTeamRows(await getGoogleSheetValues());

    lastSuccessfulData = { teams, retrievedAt: new Date() };

    return {
      teams,
      warning: null,
    };
  } catch (error) {
    console.error(
      "Unable to load participating teams from Google Sheets.",
      error instanceof Error ? error : new Error(String(error)),
    );

    if (lastSuccessfulData) {
      return {
        teams: lastSuccessfulData.teams,
        warning: `Error occurred. Unable to show the latest teams. Showing a previous list from ${getDateParts(lastSuccessfulData.retrievedAt).monthDayLong}.`,
      };
    }

    return {
      teams: [],
      warning: "Error occurred. Unable to show the latest teams.",
    };
  }
}
