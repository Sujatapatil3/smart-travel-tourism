
function PackageCard({ packageData }) {
  return (
    <div className="destination-card">
      <div className="destination-info">
        <h3>{packageData.name}</h3>

        <p>
          <strong>Destination:</strong> {packageData.destination}
        </p>

        <p>
          <strong>Duration:</strong> {packageData.duration}
        </p>

        <p>
          <strong>Price:</strong> {packageData.price}
        </p>

        <h4 className="package-highlights-title">
          Package Highlights
        </h4>

        <ul className="package-highlights">
          {packageData.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PackageCard;
