import { useCallback } from 'react'

/**
 * SearchBar component for filtering photos by author name
 */
const SearchBar = ({ searchValue, onSearch }) => {
  // Use useCallback to prevent unnecessary re-renders
  const handleSearchChange = useCallback((e) => {
    onSearch(e.target.value)
  }, [onSearch])

  return (
    <div className="w-full mb-8">
      <input
        type="text"
        placeholder="Search by author name..."
        value={searchValue}
        onChange={handleSearchChange}
        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
      />
    </div>
  )
}

export default SearchBar
