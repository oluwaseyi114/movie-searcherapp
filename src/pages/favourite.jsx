import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../component/movieCard";
import '../css/favourite.css'
function Favourite(){
    const{Favourite}=useMovieContext()

return(
    <div className="favourites">
        <h1>My favourite movies</h1>
       {Favourite.length === 0 ? (
        <p>You haven't. added any favourite yet! </p>
       )
       :(
        <div className="movies-grid">
        {Favourite.map(movie => <MovieCard key ={movie.id} movie ={movie}/>)}
        </div>
       ) }

    </div>
)


}
export default Favourite