import "server-only";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function requiredEnvironmentVariable(name: string): string {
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

export async function getGoogleSheetValues(range: string): Promise<unknown> {
  const spreadsheetId = encodeURIComponent(getSpreadsheetId());
  const apiKey = requiredEnvironmentVariable("GOOGLE_SHEETS_API_KEY");
  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`,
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
