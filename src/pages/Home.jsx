import { useNavigate } from "react-router-dom";
import image from "../assets/image.jpg";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home">

      <img src={image} className="hero-image" />

      <div className="overlay">

        <h1>Choose Your Travel Mode</h1>

        <div className="vehicle-container">

          <div className="vehicle-box" onClick={() => navigate("/flights")}>
            ✈
            <p>Flight</p>
          </div>

          <div className="vehicle-box" onClick={() => navigate("/trains")}>
            🚆
            <p>Train</p>
          </div>

          <div className="vehicle-box" onClick={() => navigate("/buses")}>
            🚌
            <p>Bus</p>
          </div>

          <div className="vehicle-box" onClick={() => navigate("/cars")}>
            🚗
            <p>Car</p>
          </div>

          <div className="vehicle-box" onClick={() => navigate("/cruises")}>
            🚢
            <p>Cruise</p>
          </div>

          <div className="vehicle-box" onClick={() => navigate("/hotels")}>
            🏨
            <p>Hotels</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;