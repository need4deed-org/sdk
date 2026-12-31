import { VoidableProps } from "../utils";
import { BerlinDate } from "./common";

/** Berlin wall-clock time, "HH:MM". */
export type WallClockTime = string;

export interface ApiMatchScheduleSlot {
  /** Weekly RFC 5545 rule, e.g. "FREQ=WEEKLY;BYDAY=TH" or "FREQ=WEEKLY;INTERVAL=2;BYDAY=TH". */
  rrule: string;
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
