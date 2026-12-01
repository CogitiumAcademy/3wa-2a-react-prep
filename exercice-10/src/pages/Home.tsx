// src/pages/Home.tsx
import { useNavigate } from "react-router-dom";
import { destinations } from "../data/destinations";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const popularDestinations = destinations.slice(0, 3); // les 3 premières

  const handleClick = () => {
    navigate("/destinations");
  };

  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-text">
          <h1>Prêt·e à planifier votre prochain voyage ?</h1>
          <p>
            Notre mini agence de voyages vous propose une sélection de séjours
            soigneusement choisis : city trips, road trips, évasions nature…
            Le tout pour pratiquer React Router DOM en douceur 😉
          </p>

          <button onClick={handleClick}>Découvrir les destinations</button>

          <p className="home-hero-note">
            Application pédagogique — aucune réservation réelle ne sera effectuée.
          </p>
        </div>

        <div className="home-hero-highlight">
          <p className="home-badge">Nouveau</p>
          <h2>Des voyages pour apprendre</h2>
          <p>
            Chaque destination est un prétexte pour manipuler les routes, les
            paramètres d’URL et la navigation en React + TypeScript.
          </p>
        </div>
      </section>

      {/* ARGUMENTS */}
      <section className="home-features">
        <div className="home-feature">
          <h3>✈ Navigation fluide</h3>
          <p>
            Explorez la liste des destinations, consultez le détail d&apos;un
            séjour et revenez en arrière sans recharger la page.
          </p>
        </div>
        <div className="home-feature">
          <h3>🧭 Routing moderne</h3>
          <p>
            Découvrez les routes paramétrées, l&apos;utilisation de
            <code> useParams</code> et <code>useNavigate</code>, le tout dans
            un cas pratique concret.
          </p>
        </div>
        <div className="home-feature">
          <h3>💻 TypeScript friendly</h3>
          <p>
            Des types clairs pour les destinations, un code plus robuste et
            plus lisible pour vos futurs projets.
          </p>
        </div>
      </section>

      {/* DESTINATIONS POPULAIRES */}
      <section className="home-popular">
        <div className="home-popular-header">
          <h2>Destinations populaires</h2>
          <button onClick={handleClick}>Voir toutes les destinations</button>
        </div>

        <div className="destinations-grid">
          {popularDestinations.map((destination) => (
            <div key={destination.id} className="destination-card">
              <img
                src={destination.img}
                alt={destination.name}
                className="destination-img"
              />
              <h3>{destination.name}</h3>
              <p>{destination.country}</p>
              <p className="home-popular-duration">{destination.duration}</p>
              <p className="home-popular-price">
                À partir de <strong>{destination.price} €</strong>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
