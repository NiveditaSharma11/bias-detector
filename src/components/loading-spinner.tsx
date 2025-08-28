export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 my-12" role="status" aria-live="polite">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 bg-accent rounded-full animate-pulse opacity-75" style={{ boxShadow: '0 0 20px 5px hsl(var(--accent))' }}></div>
        <div className="absolute inset-2 bg-accent/50 rounded-full animate-pulse delay-150"></div>
      </div>
      <p className="text-accent font-semibold text-lg tracking-widest uppercase">
        Analyzing...
      </p>
    </div>
  );
}
