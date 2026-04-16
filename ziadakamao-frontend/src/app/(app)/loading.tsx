export default function AppLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-brand-electric border-t-transparent rounded-full animate-spin" />
        <p className="text-surface-400 text-sm font-medium">Loading...</p>
      </div>
    </div>
  );
}
