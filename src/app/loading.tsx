export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-limewash">
      <div className="w-10 h-10 border-2 border-terracotta/30 border-t-terracotta rounded-full animate-spin mb-4" />
      <span className="text-xs font-sans uppercase tracking-widest text-deep-olive/60">
        Loading Kyma Bay...
      </span>
    </div>
  );
}
