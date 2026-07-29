import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Product from './pages/Product'
import WhyHeadPro from './pages/WhyHeadPro'
import ReviewsPage from './pages/ReviewsPage'
import FaqPage from './pages/FaqPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/why-headpro" element={<WhyHeadPro />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/faq" element={<FaqPage />} />
      </Route>
    </Routes>
  )
}

export default App
