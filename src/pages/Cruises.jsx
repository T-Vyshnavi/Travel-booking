function Cruises() {
  const cruises = [
    { name: "Royal Caribbean", route: "Goa → Lakshadweep", price: "₹8000" },
    { name: "Cordelia Cruise", route: "Mumbai → Goa", price: "₹6000" },
    { name: "Costa Cruise", route: "Chennai → Sri Lanka", price: "₹10000" }
  ];

  return (
    <div className="container">
      <h2>Available Cruises</h2>

      {cruises.map((cruise, index) => (
        <div key={index} className="card">
          <h3>{cruise.name}</h3>
          <p>{cruise.route}</p>
          <p>Price: {cruise.price}</p>
          <button>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default Cruises;