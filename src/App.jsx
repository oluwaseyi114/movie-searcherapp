import{BrowserRouter as Router,Routes,Route} from ''
import Navbar from'../component/Navbar'
import Home from './pages/home'
import Favourite from './pages/favourite'

import './App.css'

import { MovieProvider } from './context/MovieContext'

function App() {
  

  return (
    <Router>
      <MovieProvider>
    <div className='app'>
      <NavBar />
<main className="main-content">
  <Routes>
    <Route path="/" element={< Home />}/>
    <Route path="/favourites" element={<Favourite/>}/>
  </Routes>
</main>
    </div>
    </MovieProvider>
    </Router>
  )

}

export default App