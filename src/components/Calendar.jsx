import { AnimatePresence, motion } from "framer-motion";
import useDateRange from "../hooks/useDateRange";
import useMonthNavigation from "../hooks/useMonthNavigation";

import Header from "./Header";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import HeroImage from "./HeroImage";

export default function Calendar() {
  const { start, end, selectDate, isInRange } = useDateRange();

  const { month, nextMonth, prevMonth } = useMonthNavigation();

  return (
    <section className="w-[920px] max-w-[95vw] bg-white rounded-[32px] shadow-[0_30px_80px_rgba(0,0,0,0.12)] overflow-hidden">
      {/* Hero */}
      <HeroImage month={month} selectedDate={start} />

      <Header month={month} nextMonth={nextMonth} prevMonth={prevMonth} />

      <AnimatePresence mode="wait">
        <motion.div
          key={month.format("MM")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <CalendarGrid
            month={month}
            start={start}
            end={end}
            selectDate={selectDate}
            isInRange={isInRange}
          />
        </motion.div>
      </AnimatePresence>

      <NotesPanel start={start} end={end} />
    </section>
  );
}
