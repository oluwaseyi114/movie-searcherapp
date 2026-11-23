import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MovieProvider } from './context/MovieContext.jsx'
import './css/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieProvider>
    <App />
</MovieProvider>
  </StrictMode>,
)
