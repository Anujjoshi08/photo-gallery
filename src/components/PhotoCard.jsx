export default function PhotoCard({ photo, favourites, dispatch }) {
  const isFav = favourites.some((fav) => fav.id === photo.id);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 hover:-translate-y-1">

      <div className="overflow-hidden">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-52 object-cover hover:scale-105 transition duration-300"
        />
      </div>

      <div className="flex justify-between items-center px-4 py-3">
        <p className="font-medium text-gray-700">{photo.author}</p>

        <button
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAV",
              payload: photo,
            })
          }
          className="text-2xl transition"
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>

    </div>
  );
}