import { useState } from "react";
import HotelCard from "../components/HotelCard";

function Hotels() {

  const [hotels] = useState([
    { id: 1, name: "Grand Palace", location: "Mumbai", price: 3000 },
    { id: 2, name: "Sea View Resort", location: "Goa", price: 5000 },
    { id: 3, name: "Royal Stay", location: "Delhi", price: 4000 },
  ]);

  return (
    <div className="container">
      <h2>Available Hotels</h2>

      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}

export default Hotels;