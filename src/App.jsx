import { useState, useMemo, useCallback, useReducer, useEffect } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favouritesReducer } from "./reducers/favouritesReducer";
import PhotoCard from "./components/PhotoCard";

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    () => {
      const stored = localStorage.getItem("favourites");
      return stored ? JSON.parse(stored) : [];
    }
  );

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading photos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-xl">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100">

      {/* Header */}
      <div className="w-full bg-white shadow-sm py-6 mb-8">

        <h1 className="text-4xl font-bold text-center text-gray-800     tracking-wide">
          📸 Photo Gallery
        </h1>

      </div>

      {/* Main Container */}
      <div className="px-8 lg:px-16">

        {/* Search Bar */}
        <div className="mb-10 flex justify-center">
          <input
            type="text"
            placeholder="Search photos by author..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full max-w-xl p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 pb-10">
          {filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              favourites={favourites}
              dispatch={dispatch}
            />
          ))}
        </div>

      </div>
    </div>
  );
}