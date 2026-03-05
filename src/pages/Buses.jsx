function Buses() {

  const buses = [
    { name: "APSRTC", route: "Hyderabad → Vijayawada", price: "₹500" },
    { name: "Orange Travels", route: "Hyderabad → Bangalore", price: "₹900" }
  ];

  return (
    <div className="container">

      <h2>Available Buses</h2>

      {buses.map((bus, index) => (

        <div key={index} className="card">

          <h3>{bus.name}</h3>
          <p>{bus.route}</p>
          <p>{bus.price}</p>

          <button>Book Now</button>

        </div>

      ))}

    </div>
  );
}

export default Buses;