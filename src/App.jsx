import Calendar from "./components/Calendar";

export default function App() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start  overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-slate-100" />

      {/* Soft radial glow */}
      <div className="absolute top-32 w-[700px] h-[700px] bg-indigo-200/30 blur-[140px] rounded-full" />

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-[52px] md:text-[64px] font-semibold tracking-tight text-slate-800 text-center leading-tight">
          Wall Calendar
          <p className="text-slate-500 text-lg  text-center max-w-xl">
            Plan smarter with a beautiful seasonal calendar experience
          </p>
        </h1>

        <Calendar />
      </div>
    </main>
  );
}
