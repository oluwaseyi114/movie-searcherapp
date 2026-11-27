const BASE_URI = "https://api.themoviedb.org/3"
const API_KEY = "e097e35becd93b285cee29c760aad9f2"

export async function getPopularMovies() {
  try {
    const response = await fetch(`${BASE_URI}/movie/popular?api_key=${API_KEY}`)

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()

    return data.results
  } catch (error) {
    console.log('Error fetching popular movies', error)

    throw error
  }
}

export async function searchMovies(query) {
  try {
    const response = await fetch(`${BASE_URI}/search/movie?api_key=${API_KEY}&query=${query}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()

    return data.results
  } catch (error) {
    console.log('Error Searching for movie', error)

    throw error
  }
}