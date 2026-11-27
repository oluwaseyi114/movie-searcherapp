import { useState } from "react"

import '../css/SearchBar.css'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (onSearch && query.trim()) {
      onSearch(query)
    }
  }

  // const handleClear = () => {
  //   setQuery("")

  //   if (onSearch) {
  //     onSearch("")
  //   }
  // }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-container">
        <input type="text"
          placeholder="Search for movies..."
          value={query}
          className="search-input"
          onChange={
            (e) => { setQuery(e.target.value) }
          } />
      </div>

      <button type="submit" className="search-button"> Search </button>
    </form>
  )
}

export default SearchBar