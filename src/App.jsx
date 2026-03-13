import { useReducer, useState, useCallback, useMemo } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";
import Spinner from "./components/Spinner";
import ErrorMessage from "./components/ErrorMessage";
import { favouritesReducer } from "./reducers/favouritesReducer";

const initialFavouritesState = {
  favourites: JSON.parse(localStorage.getItem("favourites")) || [],
};

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState("");
  const [favouritesState, dispatch] = useReducer(
    favouritesReducer,
    initialFavouritesState
  );

  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleToggleFavourite = useCallback((photo) => {
    dispatch({ type: "TOGGLE_FAVOURITE", payload: photo });
  }, []);

  const filteredPhotos = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return photos;
    return photos.filter((p) => p.author.toLowerCase().includes(q));
  }, [photos, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0c0c0f]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-[#0c0c0f] border-b border-zinc-800 px-6 py-3 flex items-center gap-4">

        {/* Search bar */}
        <SearchBar value={searchQuery} onChange={handleSearch} />

        {/* Favourites icon with counter */}
        <div className="relative flex-shrink-0 flex items-center justify-center bg-[#e60023] rounded-full w-11 h-11">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5">
            <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          {favouritesState.favourites.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-white text-[#e60023] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md">
              {favouritesState.favourites.length}
            </span>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading && <Spinner />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <Gallery
            photos={filteredPhotos}
            favourites={favouritesState.favourites}
            onToggleFavourite={handleToggleFavourite}
          />
        )}
      </main>
    </div>
  );
}