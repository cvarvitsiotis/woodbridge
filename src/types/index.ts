import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export interface DivisionType {
  num: number;
  numRoman: string;
  name: string;
}

export interface DivisionsType {
  [key: string]: DivisionType;
}

export interface RaceType {
  num: number;
  time: string;
  divisions?: DivisionType[];
  level: LevelType;
  heat?: string;
  gender: string;
}

export interface LevelType {
  level: string;
  scheduleFormat?: string;
  isIndivOnly?: boolean;
  resultLink: string;
  resultOrder: number;
}

export interface LevelsType {
  [key: string]: LevelType;
}

export interface PageType {
  menuLabel: string;
  pageLabel?: string;
  path: string;
  parent?: string;
}

export interface PagesType {
  [key: string]: PageType;
}

export interface ParticipatingTeamType {
  id: number;
  name: string;
  raceDay: string;
  division?: DivisionType;
  varsityHeat?: string;
  registrationStatus?: "Accepted" | "Waitlist" | "Pending Review";
  city: string;
  state: string;
}

export interface ParticipatingTeamsData {
  teams: ParticipatingTeamType[];
  warning: string | null;
}

export interface FeaturedTeamType {
  id: number;
  name: string;
  city: string;
  state: string;
  level: LevelType;
  gender: string;
}

export interface FeaturedIndividualType {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  teamName: string;
  teamCity: string;
  teamState: string;
  level: LevelType;
  gender: string;
}

export interface AllTimeIndividualType {
  id: number;
  key?: string;
  place?: number;
  name: string;
  normalizedTime: string;
  firstName: string;
  lastName: string;
  gender: string;
  grade: string;
  team: string;
  time: string;
  year: string;
  course: string;
}

export interface AllTimeTeamType {
  id: number;
  key?: string;
  place?: number;
  normalizedTime: string;
  gender: string;
  team: string;
  time: string;
  year: string;
  course: string;
}

export interface LinkType {
  url: string;
  description: string;
}

export interface ParkingInstructionType {
  accordionTitle?: string;
  description: string;
  location: string;
  includeWaypoint: boolean;
  modalLinkLabel: string;
  modalTitle: string;
}

export interface ParkingInstructionTypes {
  [key: string]: ParkingInstructionType;
}

export interface ParseUltraStateType {
  raceStartTime: string;
  setRaceStartTime: (value: string) => void;
  runnerResultTime: string;
  setRunnerResultTime: (value: string) => void;
  runnerBib: string;
  setRunnerBib: (value: string) => void;
  fileContent: string | null;
  setFileContent: (value: string | null) => void;
}

export interface UltraResult {
  bib: string;
  finishTime: number;
  originalOrder: number;
}

export interface RawResult {
  bib: string;
  place: number;
  resultTime: number;
  resultTimeStrFull: string;
  resultTimeRounded: number;
  resultTimeRoundedStr: string;
}

export interface IndividualType {
  bib?: number;
  firstName?: string;
  lastName?: string;
  gender: string;
  age?: number;
  team: string;
}

export interface IndividualResultType extends IndividualType {
  year?: number;
  raceNum?: number;
  place: number;
  overallPlace?: number;
  resultTime?: number;
  resultTimeStr?: string;
  scoringPlace?: number;
}

export interface OverallGenderType {
  param: string;
  label: string;
  code: string;
}

export interface OverallGendersType {
  [key: string]: OverallGenderType;
}

export interface TeamResultType {
  place?: number;
  team: string;
  score?: number;
  firstFourScore?: number;
  sixthRunnerPlace?: number;
  scoringTime?: number;
  scoringTimeStr?: string;
  averageTimeStr?: string;
  spreadTimeStr?: string;
  individualResults: IndividualResultType[];
}
