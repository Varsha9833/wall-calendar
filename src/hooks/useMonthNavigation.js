import { useState, useEffect } from "react";
import dayjs from "dayjs";

export default function useMonthNavigation() {
  const [month, setMonth] = useState(dayjs());

  /*
   Restore last viewed month
  */
  useEffect(() => {
    const savedMonth = localStorage.getItem("calendar-current-month");

    if (savedMonth) {
      setMonth(dayjs(savedMonth));
    }
  }, []);

  /*
   Persist month
  */
  useEffect(() => {
    localStorage.setItem("calendar-current-month", month.format("YYYY-MM-DD"));
  }, [month]);


  const nextMonth = () => {
    setMonth((prev) => prev.add(1, "month"));
  };

  const prevMonth = () => {
    setMonth((prev) => prev.subtract(1, "month"));
  };

  const goToToday = () => {
    setMonth(dayjs());
  };

  return {
    month,
    nextMonth,
    prevMonth,
    goToToday,
  };
}
