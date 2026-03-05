function HotelCard({ hotel }) {
  return (
    <div className="card">
      <h3>{hotel.name}</h3>
      <p>Location: {hotel.location}</p>
      <p>Price: ₹{hotel.price}</p>
    </div>
  );
}

export default HotelCard;