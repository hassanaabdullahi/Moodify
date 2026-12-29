import { useState } from "react";
import { BookHeart, ChevronRight, Leaf } from "lucide-react";
import { NavLink } from "react-router-dom";
import MoodSelector, { moods } from "../components/MoodSelector";
import QuoteCard from "../components/QuoteCard";

const dayKey = () => new Date().toLocaleDateString("en-CA");
const greeting = () => {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 18
      ? "Good afternoon"
      : "Good evening";
};
export default function Home({ entries, setEntries }) {
  const [mood, setMood] = useState("");
  const [saved, setSaved] = useState(false);
  const count = entries.filter((entry) => entry.day === dayKey()).length;
  return (
    <>
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-[#a0a69e]">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-[30px]">
            {greeting()}, Hassana <span>☀️</span>
          </h1>
        </div>
        <div className="hidden h-10 w-10 place-items-center rounded-full border border-[#e8ebe4] bg-white text-[#6c9675] sm:grid">
          <Leaf size={18} />
        </div>
      </header>
      <section className="rounded-[26px] bg-[#e8f2e8] p-6 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#77977b]">
              A little check-in
            </p>
            <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
              How are you feeling today?
            </h2>
          </div>
          <span className="text-3xl">🌱</span>
        </div>
        <MoodSelector
          value={mood}
          onChange={(value) => {
            setMood(value);
            setSaved(false);
          }}
        />
        <button
          disabled={!mood}
          onClick={() => {
            setEntries([
              {
                id: Date.now(),
                date:
                  "Today · " +
                  new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                mood,
                emoji: moods.find((item) => item.label === mood).emoji,
                text: "A little check-in with myself.",
                day: dayKey(),
              },
              ...entries,
            ]);
            setSaved(true);
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#497e57] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#3c6d49] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {saved ? "Check-in saved ✓" : "Save my check-in"}
          <ChevronRight size={16} />
        </button>
      </section>
      <div className="mt-6 grid gap-5 md:grid-cols-[1.2fr_.8fr]">
        <QuoteCard />
        <section className="rounded-[24px] border border-[#eceee9] bg-white p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#a0a69e]">
            Your little wins
          </p>
          <h2 className="mt-2 text-lg font-semibold">This week</h2>
          <div className="mt-5 flex items-end justify-between">
            {["M", "T", "W", "T", "F", "S", "S"].map((label, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div
                  className={`grid h-9 w-9 place-items-center rounded-xl text-sm ${index < 2 ? "bg-[#e8f2e8]" : "bg-[#f6f7f4]"}`}
                >
                  {index < 2 ? "•" : ""}
                </div>
                <span className="text-[10px] text-[#a0a69e]">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#8e968c]">
            {count
              ? "You checked in today. Nice work showing up."
              : "A moment for yourself counts as progress."}
          </p>
        </section>
      </div>
      <NavLink
        to="/journal"
        className="mt-6 flex items-center justify-between rounded-[22px] border border-[#eceee9] bg-white p-5 transition hover:border-[#cbdacb] sm:p-6"
      >
        <div className="flex items-center gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f5eee6] text-[#a77b55]">
            <BookHeart size={20} />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Make space to reflect</h2>
            <p className="mt-1 text-xs text-[#989e96]">
              A few words can help you untangle your day.
            </p>
          </div>
        </div>
        <ChevronRight size={19} className="text-[#a0aa9f]" />
      </NavLink>
    </>
  );
}
