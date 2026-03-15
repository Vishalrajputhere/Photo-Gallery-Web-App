/**
 * PhotoCard component to display individual photo
 */
const PhotoCard = ({ photo, isFavourite, onFavouriteToggle }) => {
  const handleFavouriteClick = () => {
    onFavouriteToggle(photo.id)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Photo Image */}
      <div className="relative w-full h-64 overflow-hidden bg-gray-200">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Photo Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
          {photo.author}
        </h3>

        {/* Heart Button */}
        <button
          onClick={handleFavouriteClick}
          className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
            isFavourite
              ? 'bg-red-500 text-white'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
          title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <span className="text-xl">♥</span>
        </button>
      </div>
    </div>
  )
}

export default PhotoCard
