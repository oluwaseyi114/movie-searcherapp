import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { MovieProvider } from './context/MovieContext'

import NavBar from './component/Navbar'
import Home from './pages/home'
import Favourite  from './pages/favourite'

import './css/App.css'

function App() {
  return (
    <Router>
      <MovieProvider>
        <div className='app'>
          <NavBar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favourite />} />
            </Routes>
          </main>
        </div>
      </MovieProvider>
    </Router>
  )
}

export default App