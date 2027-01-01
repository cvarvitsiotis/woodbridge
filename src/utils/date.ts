export function getDateNow(): number {
  return Date.now();
}

export const pacificTimeZone = "America/Los_Angeles";

const pacificDateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: pacificTimeZone,
  calendar: "gregory",
  numberingSystem: "latn",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const pacificMonthShortFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: pacificTimeZone,
  month: "short",
});

const pacificMonthLongFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: pacificTimeZone,
  month: "long",
});

const pacificDayShortFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: pacificTimeZone,
  weekday: "short",
});

const pacificDayLongFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: pacificTimeZone,
  weekday: "long",
});

type PacificDateTimeParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

function getPacificDateTimeParts(date: Date): PacificDateTimeParts {
  const formattedParts = pacificDateTimeFormatter.formatToParts(date);

  function getPart(type: "year" | "month" | "day" | "hour" | "minute" | "second"): number {
    const part = formattedParts.find((formattedPart) => formattedPart.type === type);

    if (!part) {
      throw new Error(`Unable to format Pacific date ${date.toISOString()} as ${type}.`);
    }

    return Number(part.value);
  }

  return {
    year: getPart("year"),
    month: getPart("month"),
    day: getPart("day"),
    hour: getPart("hour"),
    minute: getPart("minute"),
    second: getPart("second"),
  };
}

function getPacificUtcOffsetInMilliseconds(date: Date): number {
  const parts = getPacificDateTimeParts(date);

  return (
    Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    ) - date.getTime()
  );
}

export function getPacificDate(
  year: number,
  monthIndex: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0,
): Date {
  const wallTime = Date.UTC(year, monthIndex, day, hour, minute, second);
  let time = wallTime;

  for (let iteration = 0; iteration < 2; iteration += 1) {
    time = wallTime - getPacificUtcOffsetInMilliseconds(new Date(time));
  }

  return new Date(time);
}

export function addPacificDays(date: Date, days: number): Date {
  if (!Number.isInteger(days)) {
    throw new RangeError("Pacific date offset must be a whole number of days.");
  }

  const parts = getPacificDateTimeParts(date);
  const shiftedUtcDate = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + days));

  return getPacificDate(
    shiftedUtcDate.getUTCFullYear(),
    shiftedUtcDate.getUTCMonth(),
    shiftedUtcDate.getUTCDate(),
    parts.hour,
    parts.minute,
    parts.second,
  );
}

export function withPacificTime(date: Date, hour: number, minute = 0, second = 0): Date {
  const parts = getPacificDateTimeParts(date);

  return getPacificDate(
    parts.year,
    parts.month - 1,
    parts.day,
    hour,
    minute,
    second,
  );
}

export function getDateParts(date: Date) {
  const { year, day } = getPacificDateTimeParts(date);
  const monthShort = pacificMonthShortFormatter.format(date);
  const monthLong = pacificMonthLongFormatter.format(date);
  const dayDescriptionShort = pacificDayShortFormatter.format(date);
  const dayDescriptionLong = pacificDayLongFormatter.format(date);
  const time = date.getTime();

  return {
    date,
    time,
    monthShort,
    monthLong,
    day,
    dayDescriptionShort,
    dayDescriptionLong,
    year,
    dayDescriptionMonthDayShort: `${dayDescriptionShort}, ${monthShort} ${day}`,
    dayDescriptionMonthDayYearShort: `${dayDescriptionShort}, ${monthShort} ${day}, ${year}`,
    dayDescriptionMonthDayYearLong: `${dayDescriptionLong}, ${monthLong} ${day}, ${year}`,
    monthDayShort: `${monthShort} ${day}`,
    monthDayLong: `${monthLong} ${day}`,
  };
}
