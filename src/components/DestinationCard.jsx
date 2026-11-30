
import { Link } from "react-router-dom";

function DestinationCard({ destination, onRemove }) {
  const addToFavorites = () => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favoriteDestinations") || "[]"
    );

    if (!savedFavorites.includes(destination.id)) {
      savedFavorites.push(destination.id);

      localStorage.setItem(
        "favoriteDestinations",
        JSON.stringify(savedFavorites)
      );

      alert("Destination added to favorites!");
    } else {
      alert("This destination is already in your favorites!");
    }
  };

  return (
    <div className="destination-card">
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-info">
        <h3>
          {destination.name}, {destination.country}
        </h3>

        <p>{destination.description}</p>

        <p>
          <strong>Estimated Price: {destination.price}</strong>
        </p>

        {onRemove ? (
          <button
            className="favorite-button"
            onClick={() => onRemove(destination.id)}
          >
            Remove from Favorites
          </button>
        ) : (
          <button
            className="favorite-button"
            onClick={addToFavorites}
          >
            ♡ Add to Favorites
          </button>
        )}

        <Link
          to={`/destinations/${destination.id}`}
          className="details-link"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;
