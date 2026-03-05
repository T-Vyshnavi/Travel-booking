import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Flights from "./pages/Flights";
import Trains from "./pages/Trains";
import Buses from "./pages/Buses";
import Cars from "./pages/Cars";
import Cruises from "./pages/Cruises";
import Hotels from "./pages/Hotels";
import Booking from "./pages/Booking";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/trains" element={<Trains />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cruises" element={<Cruises />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;