import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter , Routes , Route , Link } from 'react-router-dom'
import Home from "./pages/Home"
import About from "./pages/About"

function App(){
  return(
    <BrowserRouter>
        <header>
          <Link to="/" className="site-logo" > #VANLIFE </Link>
          <nav>
             <Link to="/about" >About</Link>
             <Link to="/about" >Vans</Link>
          </nav>
        </header>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
        </Routes>
    </BrowserRouter>
  )

}


createRoot(document.getElementById('root')).render(
 
    <App />
  
)
