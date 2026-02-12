import {
  format,
  subDays,
  isBefore,
  differenceInMinutes,
  differenceInHours,
  differenceInDays,
} from "date-fns";

export const formatDate = (date: Date): string => {
  const now = new Date();
  const fiveDaysAgo = subDays(now, 5);

  if (isBefore(date, fiveDaysAgo)) {
    return format(date, "dd/MM/yyyy");
  }

  const mins = differenceInMinutes(now, date);
  if (mins === 0) return "now";
  if (mins < 60) return `${mins}m`;

  const hours = differenceInHours(now, date);
  if (hours < 24) return `${hours}h`;

  const days = differenceInDays(now, date);
  return `${days}d`;
};
