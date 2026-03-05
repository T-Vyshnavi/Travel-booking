function VehicleCard({ vehicle, onSelect }) {
  return (
    <div className="card">
      <h3>{vehicle.type}</h3>
      <p>From: {vehicle.from}</p>
      <p>To: {vehicle.to}</p>
      <p>Price: ₹{vehicle.price}</p>

      <button onClick={() => onSelect(vehicle)}>
        Book Now
      </button>
    </div>
  );
}

export default VehicleCard;