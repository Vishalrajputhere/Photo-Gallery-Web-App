import { useState, useMemo } from 'react'
import SearchBar from './SearchBar'
import PhotoCard from './PhotoCard'

/**
 * Gallery component to display filtered photos in a responsive grid
 */
const Gallery = ({ photos, loading, error, favourites, onFavouriteToggle }) => {
  const [searchValue, setSearchValue] = useState('')

  // Use useMemo to compute filtered photos list
  const filteredPhotos = useMemo(() => {
    if (!searchValue.trim()) {
      return photos
    }

    return photos.filter(photo =>
      photo.author.toLowerCase().includes(searchValue.toLowerCase())
    )
  }, [photos, searchValue])

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading photos...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 max-w-md text-center">
          <p className="text-red-700 text-lg font-semibold">
            Failed to load photos. Please try again later.
          </p>
        </div>
      </div>
    )
  }

  // No photos state
  if (!photos || photos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 text-lg">No photos available</p>
      </div>
    )
  }

  return (
    <div>
      {/* Search Bar */}
      <SearchBar searchValue={searchValue} onSearch={setSearchValue} />

      {/* Results Info */}
      <div className="mb-6 text-gray-600">
        {searchValue && (
          <p>
            Found {filteredPhotos.length} photo{filteredPhotos.length !== 1 ? 's' : ''} by &quot;{searchValue}&quot;
          </p>
        )}
      </div>

      {/* No search results state */}
      {filteredPhotos.length === 0 && searchValue ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No photos found for &quot;{searchValue}&quot;</p>
        </div>
      ) : (
        /* Responsive Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPhotos.map(photo => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFavourite={favourites.includes(photo.id)}
              onFavouriteToggle={onFavouriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Gallery
