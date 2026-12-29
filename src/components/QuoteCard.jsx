export default function QuoteCard() {
  return (
    <section className="rounded-[24px] border border-[#eceee9] bg-white p-6 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#a0a69e]">
            A thought for today
          </p>
          <h2 className="mt-2 text-lg font-semibold">Take what you need</h2>
        </div>
        <span className="text-2xl">✨</span>
      </div>
      <blockquote className="text-[17px] leading-relaxed text-[#586257]">
        “Almost everything will work again if you unplug it for a few minutes,
        including you.”
      </blockquote>
      <p className="mt-4 text-xs font-medium text-[#9da49b]">— Anne Lamott</p>
    </section>
  );
}
