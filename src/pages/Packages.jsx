
import packages from "../data/packages.json";
import PackageCard from "../components/PackageCard";

function Packages() {
  return (
    <div className="destinations-section">

      <div className="destination-heading">
        <p className="section-tag">EXPLORE OUR OFFERS</p>

        <h2>Tour Packages</h2>

        <p>Choose a package for your next adventure.</p>
      </div>

      {packages.length > 0 ? (
        <div className="destination-grid">
          {packages.map((packageData) => (
            <PackageCard
              key={packageData.id}
              packageData={packageData}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h3>No Tour Packages Available</h3>
          <p>Please check back later for exciting travel packages.</p>
        </div>
      )}

    </div>
  );
}

export default Packages;
