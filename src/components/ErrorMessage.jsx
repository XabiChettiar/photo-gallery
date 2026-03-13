export default function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-3 text-center">
      <p className="text-4xl">⚠️</p>
      <p className="text-[#e60023] font-medium">Something went wrong</p>
      <p className="text-zinc-500 text-sm max-w-sm">{message}</p>
    </div>
  );
}