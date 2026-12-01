// src/pages/DestinationDetails.tsx
import { useParams, useNavigate } from "react-router-dom";
import { destinations } from "../data/destinations";
import type { Destination } from "../data/destinations";

type RouteParams = {
  id?: string;
};

const DestinationDetails: React.FC = () => {
  const { id } = useParams<RouteParams>();
  const navigate = useNavigate();

  const destinationId = Number(id);
  const destination: Destination | undefined = destinations.find(
    (d) => d.id === destinationId
  );

  const handleBack = () => {
    navigate("/destinations");
  };

  if (!destination) {
    return (
      <div>
        <h1>Destination introuvable</h1>
        <button onClick={handleBack}>Retour</button>
      </div>
    );
  }

  return (
    <div>
      <h1>{destination.name}</h1>

      <img
        src={destination.img}
        alt={destination.name}
        className="destination-detail-img"
      />

      <p><strong>Pays :</strong> {destination.country}</p>
      <p><strong>Durée :</strong> {destination.duration}</p>
      <p><strong>Prix :</strong> {destination.price} €</p>
      <p>{destination.description}</p>

      <button onClick={handleBack}>Retour aux destinations</button>
    </div>
  );
};

export default DestinationDetails;
