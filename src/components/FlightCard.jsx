function FlightCard({ flight, onBook }) {
  return (
    <div className="card">
      <h3>{flight.from} ➜ {flight.to}</h3>
      <p>Price: ₹{flight.price}</p>
      <button onClick={() => onBook(flight)}>
        Book Now
      </button>
    </div>
  );
}

export default FlightCard;