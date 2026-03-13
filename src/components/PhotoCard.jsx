export default function PhotoCard({ photo, isFavourited, onToggleFavourite }) {
  const imageUrl = `https://picsum.photos/id/${photo.id}/400/${300 + (parseInt(photo.id) % 3) * 100}`;

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-zinc-900 cursor-zoom-in border border-[#e60023]/40 hover:border-[#e60023] transition-colors duration-300">
      <img
        src={imageUrl}
        alt={`Photo by ${photo.author}`}
        className="w-full h-auto block"
        loading="lazy"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-2xl" />

      {/* Heart button */}
      <button
        onClick={() => onToggleFavourite(photo)}
        aria-label={isFavourited ? "Remove from favourites" : "Add to favourites"}
        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200
          ${isFavourited
            ? "bg-[#e60023] text-white scale-110 opacity-100"
            : "bg-zinc-900/80 text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-[#e60023]"
          }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isFavourited ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>

      {/* Author on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <p className="text-white text-xs font-medium drop-shadow-lg truncate">{photo.author}</p>
      </div>
    </div>
  );
}