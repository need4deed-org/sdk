export enum ActivityLogSource {
  SCHEDULE = "schedule",
  MANUAL = "manual",
}

export interface ApiActivityLogEntry {
  id: number;
  date: Date;
  hours: number;
  source: ActivityLogSource;
  skippedAt: Date | null;
  createdByUserId: number | null;
  updatedByUserId: number | null;
}

export interface ApiActivityLogGet {
  data: ApiActivityLogEntry[];
  totalHours: number;
  count: number;
}

export interface ApiActivityLogPost {
  date: Date;
  hours: number;
}

export type ApiActivityLogEditPatch = (
  { date: Date; hours?: number } | { date?: Date; hours: number }
) & { skipped?: never };

export interface ApiActivityLogSkipPatch {
  skipped: boolean;
  date?: never;
  hours?: never;
}

export type ApiActivityLogPatch =
  ApiActivityLogEditPatch | ApiActivityLogSkipPatch;
