import { createContext,useContext,useState } from 'react'

const MovieContext =createContext()

export const useMovieContext=() => useContext(MovieContext)

export const MovieProvider=(children)=>{
    const[favourite,setFavourite]=useState([])

    const addToFavourite=(movie)=>{
        setFavourite(prev=> [...prev,movie])
    }
    const removeFromFavourite =(movieId)=>{
        setFavourite(prev=> prev.filter(movie => movie.id !== movieId))
    }
    const Isfavourite =(movieId)=>{
        return favourite.some(movie => movie.id === movieId)
    }
    const toggleFavourite = (movie) => {
        if (Isfavourite(movie.id)) {
            removeFromFavourite(movie.id)
            
        } else {
            addToFavourite(movie)
            
        }
    }

    const value={
        favourite,
        addToFavourite,
        Isfavourite,
        toggleFavourite
    }
    return(
        <MovieContext.Provider value={value}>
            
         {children}   
        </MovieContext.Provider>
    )
}
