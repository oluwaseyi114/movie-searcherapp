import { useMovieContext } from "../context/MovieContext";

import MovieCard from "../component/MovieCard";

import '../css/Favorites.css'

function Favourites() {
  const { favorites } = useMovieContext()

  return (
    <div className="favorites">
      <h1>My Favorite Movies</h1>

      {favorites.length === 0 ? (
        <p>You haven't added any favorites yet!</p>
      )
        : (
          <div className="movies-grid">
            {favorites.map(movie => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        )}
    </div>
  )
}

export default Favourites