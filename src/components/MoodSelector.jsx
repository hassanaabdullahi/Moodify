const moods = [
  { label: "Radiant", emoji: "😄", color: "bg-amber-100" },
  { label: "Good", emoji: "🙂", color: "bg-lime-100" },
  { label: "Okay", emoji: "😐", color: "bg-sky-100" },
  { label: "Low", emoji: "😔", color: "bg-violet-100" },
  { label: "Tired", emoji: "😴", color: "bg-rose-100" },
];
export { moods };
export default function MoodSelector({ value, onChange, compact = false }) {
  return (
    <div
      className={
        compact ? "flex items-center gap-2" : "grid grid-cols-5 gap-2 sm:gap-3"
      }
    >
      {moods.map((m) => (
        <button
          key={m.label}
          aria-label={m.label}
          title={m.label}
          onClick={() => onChange(m.label)}
          className={
            compact
              ? `grid h-9 w-9 place-items-center rounded-xl text-lg ${value === m.label ? "bg-[#edf5ee] ring-1 ring-[#8eb394]" : "bg-[#f8f9f6]"}`
              : `flex flex-col items-center gap-2 rounded-2xl border p-3 transition hover:-translate-y-0.5 sm:py-4 ${value === m.label ? "border-[#7eaa87] bg-[#f0f7f0] shadow-sm" : "border-transparent bg-[#f8f9f6] hover:border-[#e5e9e1]"}`
          }
        >
          <span
            className={
              compact
                ? ""
                : `grid h-11 w-11 place-items-center rounded-[15px] text-[23px] ${m.color}`
            }
          >
            {m.emoji}
          </span>
          {!compact && (
            <span
              className={`text-[11px] font-semibold ${value === m.label ? "text-[#427b55]" : "text-[#8d938b]"}`}
            >
              {m.label}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
