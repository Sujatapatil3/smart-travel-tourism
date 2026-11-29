
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations.json";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="page-section">
        <h2>Destination Not Found</h2>
        <p>Sorry, the destination you are looking for does not exist.</p>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  return (
    <div className="destination-details">

      <img
        src={destination.image}
        alt={destination.name}
        className="details-image"
      />

      <div className="details-content">
        <h2>{destination.name}</h2>

        <p className="details-country">{destination.country}</p>

        <p>{destination.description}</p>

        <h3>Popular Attractions</h3>
        <ul>
          {destination.attractions.map((attraction, index) => (
            <li key={index}>{attraction}</li>
          ))}
        </ul>

        <h3>Best Time to Visit</h3>
        <p>{destination.bestTimeToVisit}</p>

        <h3>Estimated Budget</h3>
        <p>{destination.budget}</p>

        <h3>Travel Information</h3>
        <p>{destination.travelInformation}</p>

        <Link to="/destinations" className="back-link">
          Back to Destinations
        </Link>
      </div>

    </div>
  );
}

export default DestinationDetails;
