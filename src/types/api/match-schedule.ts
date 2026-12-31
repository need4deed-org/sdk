import { VoidableProps } from "../utils";
import { BerlinDate } from "./common";

export type WallClockTime = string;

export type WeeklyRrule = string;

export interface ApiMatchScheduleSlot {
  rrule: WeeklyRrule;
  start: WallClockTime;
  end: WallClockTime;
}

export interface ApiMatchScheduleGet {
  startedOn: BerlinDate | null;
  endedOn: BerlinDate | null;
  slots: ApiMatchScheduleSlot[];
}

export type ApiMatchSchedulePatch = Partial<
  VoidableProps<ApiMatchScheduleGet, "startedOn" | "endedOn">
>;
