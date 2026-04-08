import { generateMonthMatrix } from "../utils/calendarUtils";
import DayCell from "./DayCell";

export default function CalendarGrid({
  month,
  start,
  end,
  selectDate,
  isInRange,
}) {
  const days = generateMonthMatrix(month);

  return (
    <div className="grid grid-cols-7 gap-1 px-3 pb-4">

      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
        (d) => (
          <div
            key={d}
            className="text-center text-xs font-semibold text-gray-500"
          >
            {d}
          </div>
        )
      )}

      {days.map((day, i) => (
        <DayCell
          key={i}
          day={day}
          currentMonth={month}
          start={start}
          end={end}
          selectDate={selectDate}
          isInRange={isInRange}
        />
      ))}
    </div>
  );
}