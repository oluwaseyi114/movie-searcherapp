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

    console.log('Search results:', data.results) // Log the search results for debugging
    return data.results
  } catch (error) {
    console.log('Error Searching for movie', error)

    throw error
  }
}