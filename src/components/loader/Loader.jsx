import masGroup from "../../../src/assets/masGroub.jpg";
function Loader() {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center">
        {/* Spinner circle with inner brand */}
        <div className="relative h-20 w-20">
          {/* static faint ring */}
          <div className="absolute inset-0 rounded-full border-4 border-[var(--color-primary)]/20" />
          {/* rotating arc */}
          <div className="absolute inset-0 rounded-full border-4 border-t-[var(--color-primary)] border-r-transparent border-b-transparent border-l-transparent motion-safe:animate-spin" />
          {/* inner content (fixed, not rotating) */}
          <div className="absolute inset-1 rounded-full bg-white grid place-items-center text-center shadow-sm">
            <div className="flex flex-col items-center leading-none px-1">
              <img
                src={masGroup}
                alt="MAS Group"
                className="h-5 w-auto mb-0.5"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <span className="text-[10px] font-semibold tracking-wider bg-gradient-to-r from-[var(--color-primary)] via-[#263640] to-[var(--color-primary)] bg-clip-text text-transparent">
                MAS Group
              </span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs font-medium text-[#263640]/70">Loading…</p>
      </div>
    </div>
  );
}

export default Loader;
