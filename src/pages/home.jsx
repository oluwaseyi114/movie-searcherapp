import { useState } from 'react'
import{searchMovies,getPopularMovies} from '../services/api'

import SearchBar from '../component/SearchBar'
import MovieCard from '../component/movieCard'
 import'../css/Home.css'

function Home() {

    const [movies, setMovies] = useState([])
      const [searchQuery, setSearchQuery] = useState("")
      const [loading, setLoading] = useState(true)
      const [error, setError] = useState(null)
    
      useEffect(() => {
        loadPopularMovies()
      }, [])
    
      const loadPopularMovies = async () => {
        setLoading(true)
        setError(null)
    
        try {
          const popularMovies = await getPopularMovies()
          setMovies(popularMovies)
        } catch (error) {
          setError('Failed to load movie', error)
          console.log('Failed to load movie', error)
          setMovies([])
        } finally {
          setLoading(false)
        }
      }
    
      const handleSearch = async (query) => {
        setSearchQuery(query)
    
        if (query.trim() === "") {
          await loadPopularMovies()
          return
        }
    
        try {
          setLoading(true)
          setError(null)
    
          const results = await searchMovies(query)
    
          setMovies(results)
        } catch (error) {
          console.log('Failed to search for movies', error)
          setError('Failed to search movie, please try again')
          setMovies([])
        } finally {
          setLoading(false)
        }
      }
    
      const handleRetry = () => {
        if (searchQuery.trim()) {
          handleSearch(searchQuery)
        } else {
          loadPopularMovies()
        }
      }

  return (
    <div className='Home'>
      

     
        <h1>Movie Search</h1>
        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div className='loading'>
            <p>Loading Movies...</p>
            <div className='spinner'></div>
          </div>
        )}

        {error && !loading && (
          <div className='error'>
            <p>{error}</p>
            <button onClick={handleRetry} className='retry-button'>Try Again</button>
          </div>
        )}

        {!loading && !error && searchQuery && (
          <p className='search-results'> Showing results for: <strong> {searchQuery}</strong>
            <button
              onClick={loadPopularMovies}
              className='show-all-button'
            >
              Show All Movies
            </button>
          </p>
        )}

        {
          loading ? (<p>Loading Movies...</p>) :
            (<>
              {searchQuery && (
                <p> Showing results for: <strong> {searchQuery}</strong> </p>
              )}
              {!loading&& !error &&movie.length >0 &&(

              


              <div className="movies-grid">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
              )}   

              {
                movies.length === 0 && searchQuery && (
                  <div className='no-results'>
                    <p>No movies found for: <strong> {searchQuery}</strong> </p>
                    <p>Try another movie</p>
                  </div>
                )
              }
            </>
            )}
      
    </div>
  )

}

export default Home