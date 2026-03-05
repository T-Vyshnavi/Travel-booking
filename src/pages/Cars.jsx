function Cars() {
  const cars = [
    { name: "Swift", type: "Hatchback", price: "₹1500/day" },
    { name: "Innova", type: "SUV", price: "₹3000/day" },
    { name: "Honda City", type: "Sedan", price: "₹2500/day" }
  ];

  return (
    <div className="container">
      <h2>Available Cars</h2>

      {cars.map((car, index) => (
        <div key={index} className="card">
          <h3>{car.name}</h3>
          <p>Type: {car.type}</p>
          <p>Price: {car.price}</p>
          <button>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default Cars;