import { BrowserRouter, Routes, Route } from "react-router-dom"

import Layout from "./components/Layout"
import Home from "./pages/Home"
import Wines from "./pages/Wines"
import History from "./pages/History"
import Contact from "./pages/Contact"
import Reservations from "./pages/Reservations"
import Visits from "./pages/Visits"

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/historia" element={<History />} />
                    <Route path="/vinos" element={<Wines />} />
                    <Route path="/contacto" element={<Contact />} />
                    <Route path="/reservas" element={<Reservations />} />
                    <Route path="/visitas" element={<Visits />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App