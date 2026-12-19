export function getDateNow(): number {
  return Date.now();
}

export function getDateParts(date: Date) {
  const [monthShort, monthLong, day, dayDescriptionShort, dayDescriptionLong, year, time] = [
    date.toLocaleString("default", { month: "short" }),
    date.toLocaleString("default", { month: "long" }),
    date.getDate(),
    new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date),
    new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date),
    date.getFullYear(),
    date.getTime(),
  ];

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
