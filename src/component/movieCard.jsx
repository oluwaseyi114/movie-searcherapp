import '../css/MovieCard.css'

import { useMovieContext } from "../context/MovieContext"

function MovieCard({ movie }) {

  const { isFavorite, toggleFavorite } = useMovieContext()

  const favorite = isFavorite(movie.id)


  const handleFavoriteCheck = (e) => {
    e.preventDefault()
    // e.stopPropagtion()

    toggleFavorite(movie)
  }

  return (
    <div className="movie-card">
      <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split('-')[0]} - {movie.vote_average} </p>
        <button
          onClick={handleFavoriteCheck}
          className={favorite ? 'favorited' : ''}>
          {favorite ? 'Remove Favorite' : 'Add to Favorite'}
        </button>
      </div>
    </div>
  )
}

export default MovieCard
