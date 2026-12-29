import { useState } from "react";
import { Plus } from "lucide-react";
import MoodSelector, { moods } from "../components/MoodSelector";
import JournalCard from "../components/JournalCard";
export default function Journal({ entries, setEntries }) {
  const [text, setText] = useState("");
  const [mood, setMood] = useState("Good");
  const save = () => {
    if (!text.trim()) return;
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
        text: text.trim(),
      },
      ...entries,
    ]);
    setText("");
  };
  return (
    <>
      <header className="mb-8">
        <p className="text-xs font-medium text-[#a0a69e]">
          A quiet corner for you
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-[30px]">
          My journal <span>📖</span>
        </h1>
        <p className="mt-2 text-sm text-[#8f968c]">
          Let it out. There’s no right way to write.
        </p>
      </header>
      <section className="rounded-[25px] border border-[#eceee9] bg-white p-5 sm:p-7">
        <label className="mb-3 block text-sm font-semibold" htmlFor="entry">
          What’s on your mind, Hassana?
        </label>
        <textarea
          id="entry"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Start wherever you are…"
          className="min-h-32 w-full resize-y rounded-2xl border border-[#eff0ec] bg-[#fafbf9] p-4 text-sm leading-relaxed outline-none placeholder:text-[#b5bab2] focus:border-[#a5c4a9]"
        />
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#989e96]">Feeling</span>
            <MoodSelector value={mood} onChange={setMood} compact />
          </div>
          <button
            onClick={save}
            disabled={!text.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#497e57] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3c6d49] disabled:opacity-40"
          >
            <Plus size={16} />
            Save entry
          </button>
        </div>
      </section>
      <div className="mb-4 mt-9 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#a0a69e]">
            Your reflections
          </p>
          <h2 className="mt-1 text-lg font-semibold">Recent entries</h2>
        </div>
        <span className="text-xs text-[#a0a69e]">
          {entries.length} {entries.length === 1 ? "entry" : "entries"}
        </span>
      </div>
      {entries.length ? (
        <div className="grid gap-4">
          {entries.map((entry) => (
            <JournalCard
              key={entry.id}
              entry={entry}
              onDelete={() =>
                setEntries((current) =>
                  current.filter((item) => item.id !== entry.id),
                )
              }
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#dfe5dc] bg-white p-10 text-center text-sm text-[#98a094]">
          Your journal is ready when you are. 🌿
        </div>
      )}
    </>
  );
}
