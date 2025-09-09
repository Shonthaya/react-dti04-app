import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./views/Home"
import Square from "./views/Square"
import BmrCal from "./views/BmrCal"
import CarCal from "./views/CarCal"
import MoneyCal from "./views/MoneyCal"
import Notfound from "./views/Notfound"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator/square" element={<Square />} />
        <Route path="/calculator/BmrCal" element={<BmrCal />} />
        <Route path="/calculator/CarCal" element={<CarCal />} />
        <Route path="/calculator/moneyCal" element={<MoneyCal />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App