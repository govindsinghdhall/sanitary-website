export function MadeByBrosavo() {
  return (
    <div
      className="fixed bottom-3 right-3 z-[9999] select-none"
      aria-label="Website attribution"
    >
      <a
        href="https://www.brosavo.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1 rounded-full bg-primary/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-primary-foreground backdrop-blur-sm transition-opacity hover:opacity-100 sm:text-[11px]"
        style={{ opacity: 0.75 }}
      >
        <span>Made by</span>
        <span className="font-bold tracking-wide">BROSAVO</span>
      </a>
    </div>
  );
}
