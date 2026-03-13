import PhotoCard from "./PhotoCard";

export default function Gallery({ photos, favourites, onToggleFavourite }) {
  if (photos.length === 0) {
    return (
      <div className="text-center py-24 text-zinc-500">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-lg">No photos match your search.</p>
      </div>
    );
  }

  const columns = [[], [], [], []];
  photos.forEach((photo, i) => {
    columns[i % 4].push(photo);
  });

  return (
    <>
      {/* Desktop: 4 columns */}
      <div className="hidden lg:flex gap-4 items-start">
        {columns.map((col, colIndex) => (
          <div key={colIndex} className="flex-1 flex flex-col gap-4">
            {col.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavourited={favourites.some((f) => f.id === photo.id)}
                onToggleFavourite={onToggleFavourite}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Tablet: 2 columns */}
      <div className="hidden sm:flex lg:hidden gap-4 items-start">
        {[0, 1].map((colIndex) => (
          <div key={colIndex} className="flex-1 flex flex-col gap-4">
            {photos.filter((_, i) => i % 2 === colIndex).map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavourited={favourites.some((f) => f.id === photo.id)}
                onToggleFavourite={onToggleFavourite}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Mobile: 1 column */}
      <div className="flex sm:hidden flex-col gap-4">
        {photos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavourited={favourites.some((f) => f.id === photo.id)}
            onToggleFavourite={onToggleFavourite}
          />
        ))}
      </div>
    </>
  );
}