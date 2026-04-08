export default function Header({ month, nextMonth, prevMonth }) {
  return (
    <div className="flex justify-between items-center px-6 py-4">
      <button
        onClick={prevMonth}
        className="text-lg text-gray-500 hover:text-indigo-500"
      >
        ◀
      </button>

      <span className="font-semibold text-lg text-gray-700">
        {month.format("MMMM YYYY")}
      </span>

      <button
        onClick={nextMonth}
        className="text-lg text-gray-500 hover:text-indigo-500"
      >
        ▶
      </button>
    </div>
  );
}
