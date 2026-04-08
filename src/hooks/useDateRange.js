import { useState, useEffect } from "react";
import dayjs from "dayjs";

export default function useDateRange() {
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);

  /*
   Restore saved selection
  */
  useEffect(() => {
    const savedStart = localStorage.getItem("calendar-start");

    const savedEnd = localStorage.getItem("calendar-end");

    if (savedStart) setStart(dayjs(savedStart));
    if (savedEnd) setEnd(dayjs(savedEnd));
  }, []);

  /*
   Persist selection
  */
  useEffect(() => {
    if (start)
      localStorage.setItem("calendar-start", start.format("YYYY-MM-DD"));

    if (end) localStorage.setItem("calendar-end", end.format("YYYY-MM-DD"));
  }, [start, end]);


  const selectDate = (date) => {
    // CASE 1: click same start again → deselect
    if (start && !end && date.isSame(start)) {
      setStart(null);
      return;
    }

    // CASE 2: click same end again → deselect end
    if (start && end && date.isSame(end)) {
      setEnd(null);
      return;
    }

    // CASE 3: restart selection if range exists
    if (start && end) {
      setStart(date);
      setEnd(null);
      return;
    }

    // CASE 4: selecting second date
    if (start && !end) {
      if (date.isBefore(start)) {
        setEnd(start);
        setStart(date);
      } else {
        setEnd(date);
      }
      return;
    }

    // CASE 5: first click
    setStart(date);
  };

  /*
   Range highlight logic
  */
  const isInRange = (date) => {
    if (!start || !end) return false;

    return date.isAfter(start, "day") && date.isBefore(end, "day");
  };


  const resetRange = () => {
    setStart(null);
    setEnd(null);

    localStorage.removeItem("calendar-start");
    localStorage.removeItem("calendar-end");
  };

  return {
    start,
    end,
    selectDate,
    isInRange,
    resetRange,
  };
}
