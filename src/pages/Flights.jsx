import { useState } from "react";

function Flights() {

  const [flights] = useState([
    { id: 1, from: "Delhi", to: "Mumbai", price: 4500 },
    { id: 2, from: "Chennai", to: "Hyderabad", price: 3500 },
    { id: 3, from: "Bangalore", to: "Kolkata", price: 5500 },
  ]);

  return (
    <div className="container">
      <h2>Available Flights</h2>

      {flights.map((flight) => (
        <div key={flight.id} className="card">
          <p>{flight.from} ➜ {flight.to}</p>
          <p>Price: ₹{flight.price}</p>
          <button>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default Flights;