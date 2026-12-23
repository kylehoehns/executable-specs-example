export type Visit = {
  minutes: number;
  lostTicket?: boolean;
};

/** The garage's public boundary: what a driver owes, in dollars, when they leave. */
export function feeAtExit(visit: Visit): number {
  if (visit.lostTicket) return 20;
  if (visit.minutes <= 30) return 0;

  let total = 0;
  let feeToday = 0;
  for (let minute = 0; minute < visit.minutes; minute += 60) {
    const newDay = minute % (24 * 60) === 0;
    if (newDay) feeToday = 0;

    const charge = Math.min(3, 20 - feeToday);
    feeToday += charge;
    total += charge;
  }
  return total;
}
