// src/pages/Destinations.tsx
import { Link } from "react-router-dom";
import { destinations } from "../data/destinations";

const Destinations: React.FC = () => {
  return (
    <div>
      <h1>Nos destinations</h1>

      <div className="destinations-grid">
        {destinations.map((destination) => (
          <div key={destination.id} className="destination-card">
            <img
              src={destination.img}
              alt={destination.name}
              className="destination-img"
            />

            <h2>{destination.name}</h2>
            <p>{destination.country}</p>

            <Link to={`/destinations/${destination.id}`}>
              Voir le détail
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
