import clsx from "clsx";
import { holidays } from "../utils/holidays";
import dayjs from "dayjs";
import { festivals } from "../utils/festivals";

export default function DayCell({
  day,
  currentMonth,
  start,
  end,
  selectDate,
  isInRange,
}) {
  const isStart = start?.isSame(day, "day");
  const isEnd = end?.isSame(day, "day");
  const isToday = dayjs().isSame(day, "day");

  const holiday = holidays[day.format("YYYY-MM-DD")];
  const festival = festivals[day.format("YYYY-MM-DD")];

  return (
    <div
      onClick={() => selectDate(day)}
      title={holiday || ""}
      className={clsx(
        "h-12 flex items-center justify-center rounded-xl text-[15px] font-medium transition",

        !day.isSame(currentMonth, "month") && "text-slate-300",

        day.isSame(currentMonth, "month") && "text-slate-700",

        isToday && "ring-2 ring-indigo-400 font-semibold",

        isStart &&
          "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md",

        isEnd &&
          "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md",

        isInRange(day) && "bg-indigo-50",

        "hover:bg-indigo-100 cursor-pointer",
      )}
    >
      <div>{day.date()}</div>

      {holiday && <div className="text-[10px] text-red-500">🎉</div>}
      {festival && (
        <span className="absolute bottom-1 right-1 text-[10px]">🎉</span>
      )}
    </div>
  );
}
