export default function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <div className="w-10 h-10 rounded-full border-2 border-zinc-800 border-t-[#e60023] animate-spin" />
      <p className="text-zinc-500 text-sm">Loading photos…</p>
    </div>
  );
}