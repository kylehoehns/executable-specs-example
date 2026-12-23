const FREE_MINUTES = 30;
const HOURLY_RATE = 3;
const DAILY_MAXIMUM = 20;
const LOST_TICKET_FEE = 20;

export type Stay = {
  minutes: number;
  lostTicket?: boolean;
};

/** The garage's public boundary: what a driver owes, in dollars, when they leave. */
export function feeAtExit({ minutes, lostTicket }: Stay): number {
  if (lostTicket) return LOST_TICKET_FEE;
  if (minutes <= FREE_MINUTES) return 0;

  const startedHours = Math.ceil(minutes / 60);
  const fullDays = Math.floor(startedHours / 24);
  const hoursToday = startedHours % 24;

  return fullDays * DAILY_MAXIMUM + Math.min(hoursToday * HOURLY_RATE, DAILY_MAXIMUM);
}
