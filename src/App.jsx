import { useReducer, useEffect } from 'react'
import { useFetchPhotos } from './hooks/useFetchPhotos'
import { favouritesReducer } from './reducer/favouritesReducer'
import Gallery from './components/Gallery'

const FAVOURITES_STORAGE_KEY = 'photo_gallery_favourites'

/**
 * Main App component
 */
function App() {
  // Fetch photos using custom hook
  const { photos, loading, error } = useFetchPhotos()

  // Initialize reducer with favourites from localStorage
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    (initial) => {
      const storedFavourites = localStorage.getItem(FAVOURITES_STORAGE_KEY)
      return storedFavourites ? JSON.parse(storedFavourites) : initial
    }
  )

  // Persist favourites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favourites))
  }, [favourites])

  // Handle favourite toggle
  const handleFavouriteToggle = (photoId) => {
    if (favourites.includes(photoId)) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: photoId })
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: photoId })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Photo Gallery</h1>
          <p className="text-gray-600 mt-2">
            Explore and save your favourite photos
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Gallery
          photos={photos}
          loading={loading}
          error={error}
          favourites={favourites}
          onFavouriteToggle={handleFavouriteToggle}
        />
      </main>
    </div>
  )
}

export default App
