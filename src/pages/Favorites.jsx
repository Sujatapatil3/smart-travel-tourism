
import { useState } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "../components/DestinationCard";

function Favorites() {
  const [favoriteIds, setFavoriteIds] = useState(() =>
    JSON.parse(localStorage.getItem("favoriteDestinations") || "[]")
  );

  const removeFavorite = (id) => {
    const updatedFavorites = favoriteIds.filter(
      (favoriteId) => favoriteId !== id
    );

    localStorage.setItem(
      "favoriteDestinations",
      JSON.stringify(updatedFavorites)
    );

    setFavoriteIds(updatedFavorites);
  };

  const favoriteDestinations = destinations.filter((destination) =>
    favoriteIds.includes(destination.id)
  );

  return (
    <div className="destinations-section">
      <div className="destination-heading">
        <p className="section-tag">YOUR TRAVEL COLLECTION</p>

        <h2>Your Favorite Destinations</h2>

        <p>Explore the destinations you have saved.</p>
      </div>

      {favoriteDestinations.length > 0 ? (
        <div className="destination-grid">
          {favoriteDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onRemove={removeFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h3>No Favorite Destinations Yet</h3>
          <p>
            Start exploring and add your favorite destinations here!
          </p>
        </div>
      )}
    </div>
  );
}

export default Favorites;
