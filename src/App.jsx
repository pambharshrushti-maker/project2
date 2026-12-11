import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { StoreProvider } from './assets/StoreContext'
import StoreModals from './assets/StoreModals'
import Home from './Pages/Home';
import Collection from './Pages/Collection';
import Blog from './Pages/Blog';
import About from './Pages/About';
import Account from './Pages/Account';
import AddProduct from './Pages/AddProduct';

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, search])
  return null
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/collections" element={<Collection />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <StoreModals />
      </BrowserRouter>
    </StoreProvider>
  )
}

export default App