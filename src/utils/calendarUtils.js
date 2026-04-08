import dayjs from "dayjs";

export const generateMonthMatrix = (month) => {
  const start = month.startOf("month").startOf("week");

  const end = month.endOf("month").endOf("week");

  let date = start.clone();

  const days = [];

  while (date.isBefore(end)) {
    days.push(date);
    date = date.add(1, "day");
  }

  return days;
};
