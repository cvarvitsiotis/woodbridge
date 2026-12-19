import { data } from "@/config/data";
import { getOrdinal } from "@/utils/number";
import { getDateParts } from "@/utils/date";

export const dates = getDates();

function getDates() {
  const meetStartDateParts = getDateParts(data.meetStartDate);
  const meetEndDateParts = getDateParts(getMeetEndDate());
  const meetStartToEndDateShort = `${meetStartDateParts.monthShort} ${meetStartDateParts.day}-${meetEndDateParts.day}, ${meetStartDateParts.year}`;
  const meetStartToEndDateShortWithDays = `${meetStartToEndDateShort} (${meetStartDateParts.dayDescriptionShort}-${meetEndDateParts.dayDescriptionShort})`;
  const meetAge = meetStartDateParts.year - data.firstMeetYear;
  const meetAgeOrdinal = getOrdinal(meetAge);
  const teamRegistrationStartDateParts = getDateParts(data.teamRegistrationStartDate);
  const teamRegistrationSaturdayMorningOnlyStartDateParts = getDateParts(
    data.teamRegistrationSaturdayMorningOnlyStartDate,
  );
  const teamRegistrationWaitingListOnlyStartDateParts = getDateParts(
    data.teamRegistrationWaitingListOnlyStartDate,
  );
  const teamRegistrationEndDateParts = getDateParts(data.teamRegistrationEndDate);
  const athleteRegistrationStartDateParts = getDateParts(data.athleteRegistrationStartDate);
  const athleteRegistrationLinkStartDateParts = getDateParts(data.athleteRegistrationLinkStartDate);
  const athleteRegistrationEndDateParts = getDateParts(data.athleteRegistrationEndDate);
  const participatingTeamsPublishDateParts = getDateParts(data.participatingTeamsPublishDate);
  const participatingTeamsUpdateDateParts = getDateParts(data.participatingTeamsUpdateDate);
  const featuredEntriesPublishDateParts = getDateParts(data.featuredEntriesPublishDate);
  const preOrderTShirtsStartDateParts = getDateParts(data.preOrderTShirtsStartDate);
  const preOrderTShirtsEndDateParts = getDateParts(data.preOrderTShirtsEndDate);
  const hotelReservationStartDate = getDateParts(data.hotelReservationStartDate);
  const hotelReservationEndDateEmbassySuites = getDateParts(
    data.hotelReservationEndDateEmbassySuites,
  );
  const hotelReservationEndDateComfortInn = getDateParts(data.hotelReservationEndDateComfortInn);
  const hotelReservationEndDateHiltonGardenInn = getDateParts(
    data.hotelReservationEndDateHiltonGardenInn,
  );
  const parkingPassPurchaseDateParts = getDateParts(data.parkingPassPurchaseDate);
  const entryFeeMailDateParts = getDateParts(getEntryFeeMailDate());
  const entryFeeAutoDebitDateParts = getDateParts(getEntryFeeAutoDebitDate());
  const teamRegistrationCancellationDeadlineDateParts = getDateParts(
    getTeamRegistrationCancellationDeadlineDateParts(),
  );

  return {
    meetStartDateParts,
    meetEndDateParts,
    meetStartToEndDateShort,
    meetStartToEndDateShortWithDays,
    meetAge,
    meetAgeOrdinal,
    teamRegistrationStartDateParts,
    teamRegistrationSaturdayMorningOnlyStartDateParts,
    teamRegistrationWaitingListOnlyStartDateParts,
    teamRegistrationEndDateParts,
    athleteRegistrationStartDateParts,
    athleteRegistrationLinkStartDateParts,
    athleteRegistrationEndDateParts,
    participatingTeamsPublishDateParts,
    participatingTeamsUpdateDateParts,
    featuredEntriesPublishDateParts,
    preOrderTShirtsStartDateParts,
    preOrderTShirtsEndDateParts,
    hotelReservationStartDate,
    hotelReservationEndDateEmbassySuites,
    hotelReservationEndDateComfortInn,
    hotelReservationEndDateHiltonGardenInn,
    parkingPassPurchaseDateParts,
    entryFeeMailDateParts,
    entryFeeAutoDebitDateParts,
    teamRegistrationCancellationDeadlineDateParts,
  };
}

function getMeetEndDate(): Date {
  const meetEndDate = new Date(data.meetStartDate);
  meetEndDate.setDate(meetEndDate.getDate() + 1);
  meetEndDate.setHours(23, 59, 59);
  return meetEndDate;
}

function getEntryFeeMailDate(): Date {
  const entryFeeMailDate = new Date(data.meetStartDate);
  entryFeeMailDate.setDate(entryFeeMailDate.getDate() - 15);
  return entryFeeMailDate;
}

function getEntryFeeAutoDebitDate(): Date {
  const entryFeeAutoDebitDate = getMeetEndDate();
  entryFeeAutoDebitDate.setDate(entryFeeAutoDebitDate.getDate() + 3);
  return entryFeeAutoDebitDate;
}

function getTeamRegistrationCancellationDeadlineDateParts(): Date {
  const meetEndDate = new Date(data.meetStartDate);
  meetEndDate.setDate(meetEndDate.getDate() - 18);
  return meetEndDate;
}
