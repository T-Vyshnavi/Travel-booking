import { useState } from "react";

function Trains() {

  const [trains] = useState([
    { id: 1, from: "Chennai", to: "Bangalore", price: 1200 },
    { id: 2, from: "Delhi", to: "Jaipur", price: 900 },
    { id: 3, from: "Mumbai", to: "Pune", price: 800 },
  ]);

  return (
    <div className="container">
      <h2>Available Trains</h2>

      {trains.map((train) => (
        <div key={train.id} className="card">
          <p>{train.from} ➜ {train.to}</p>
          <p>Price: ₹{train.price}</p>
          <button>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default Trains;