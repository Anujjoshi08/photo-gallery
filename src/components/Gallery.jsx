import PhotoCard from "./PhotoCard";

export default function Gallery({ photos, dispatch, favourites }) {

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

      {photos.map(photo => (

        <PhotoCard
          key={photo.id}
          photo={photo}
          dispatch={dispatch}
          favourites={favourites}
        />

      ))}

    </div>

  );

}