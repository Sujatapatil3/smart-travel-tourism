
import { useState } from "react";
import packages from "../data/packages.json";
import PackageCard from "../components/PackageCard";

function Packages() {
  const [maxPrice, setMaxPrice] = useState("");
  const [maxDuration, setMaxDuration] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const filteredPackages = packages
    .filter((packageData) => {
      const price = Number(
        packageData.price.replace(/[₹,]/g, "")
      );

      const priceMatch =
        maxPrice === "" || price <= Number(maxPrice);

      const durationMatch =
        maxDuration === "" ||
        packageData.durationDays <= Number(maxDuration);

      return priceMatch && durationMatch;
    })
    .sort((a, b) => {
      const priceA = Number(a.price.replace(/[₹,]/g, ""));
      const priceB = Number(b.price.replace(/[₹,]/g, ""));

      if (sortOrder === "low-high") {
        return priceA - priceB;
      }

      if (sortOrder === "high-low") {
        return priceB - priceA;
      }

      return 0;
    });

  return (
    <div className="destinations-section">
      <div className="destination-heading">
        <p className="section-tag">EXPLORE OUR OFFERS</p>

        <h2>Tour Packages</h2>

        <p>Choose a package for your next adventure.</p>
      </div>

      <div className="destination-filters">
        <div>
          <label>Maximum Price (₹)</label>
          <input
            type="number"
            placeholder="Enter maximum price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <div>
          <label>Maximum Trip Duration (Days)</label>
          <input
            type="number"
            min="1"
            placeholder="Enter maximum days"
            value={maxDuration}
            onChange={(e) => setMaxDuration(e.target.value)}
          />
        </div>

        <div>
          <label>Sort by Price</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>      
      </div>

      {filteredPackages.length > 0 ? (
        <div className="destination-grid">
          {filteredPackages.map((packageData) => (
            <PackageCard
              key={packageData.id}
              packageData={packageData}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h3>No Matching Packages Found</h3>
          <p>Try changing your price or duration filters.</p>
        </div>
      )}
    </div>
  );
}

export default Packages;
