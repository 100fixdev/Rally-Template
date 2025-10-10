import './App.css'
import Navbar from './components/NavBar'
import React from 'react'
import '../src/styles/Navbar.css'
import Footer from './components/Footer'

/* Páginas */
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard.jsx"; // arreglado
//import Explore from "./pages/Explore";
import ServiceDetail from "./pages/ServiceDetail";
//import Cart from "./pages/Cart";
//import MapPage from "./pages/MapPage";
import Admin from "./pages/Admin";

function App() {
  

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "90vh" }}>
        <Routes>

          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/*<Route path="/explore" element={<Explore />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/map" element={<MapPage />} />*/}
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
