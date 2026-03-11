import { BrowserRouter, Route, Routes } from "react-router-dom"
import DefaultLayout from "./layouts/DefaultLayout"
import HomePage from "./pages/HomePage"
import Prodotti from "./pages/Prodotti"
import About from "./pages/About"


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<HomePage />}> </Route>
          <Route path="/About" element={<About />}> </Route>
          <Route path="/Prodotti" element={<Prodotti />}> </Route>
          <Route path="/Prodotti/:id" element={<Prodotti />}> </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
