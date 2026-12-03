
import { Link } from "react-router-dom";
import DestinationList from "../components/DestinationList";
import PackageCard from "../components/PackageCard";
import destinations from "../data/destinations.json";
import packages from "../data/packages.json";

function Home() {
  const featuredDestinations = destinations.slice(0, 3);
  const popularPackages = packages.slice(0, 3);

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">EXPLORE THE WORLD</p>

          <h1>
            Discover Your
            <br />
            Next Great Adventure
          </h1>

          <p>
            Explore breathtaking destinations, experience new cultures
            and create unforgettable memories. ✨
          </p>

          <Link to="/destinations" className="explore-btn">
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* Dashboard Summary */}
      <section className="home-summary">
        <div className="summary-card">
          <h2>{destinations.length}</h2>
          <p>Total Destinations</p>
        </div>

        <div className="summary-card">
          <h2>{packages.length}</h2>
          <p>Available Packages</p>
        </div>

        <div className="summary-card">
          <h2>24/7</h2>
          <p>Travel Inspiration</p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro">
        <p className="section-tag">START YOUR JOURNEY</p>

        <h2>Explore Beautiful Places</h2>

        <p>
          From peaceful beaches to adventurous mountains,
          discover places that make every journey special.
        </p>
      </section>

      {/* Featured Destinations */}
      <section className="destinations-section">
        <div className="destination-heading">
          <p className="section-tag">TOP DESTINATIONS</p>
          <h2>Featured Destinations</h2>
          <p>Discover some of the world's most beautiful places.</p>
        </div>

        <DestinationList destinations={featuredDestinations} />

        <div className="home-view-more">
          <Link to="/destinations" className="details-link">
            View All Destinations
          </Link>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="destinations-section">
        <div className="destination-heading">
          <p className="section-tag">TRAVEL YOUR WAY</p>
          <h2>Popular Tour Packages</h2>
          <p>Find a travel package for your next adventure.</p>
        </div>

        <div className="destination-grid">
          {popularPackages.map((packageData) => (
            <PackageCard
              key={packageData.id}
              packageData={packageData}
            />
          ))}
        </div>

        <div className="home-view-more">
          <Link to="/packages" className="details-link">
            Explore All Packages
          </Link>
        </div>
      </section>

      {/* Travel Categories */}
      <section className="home-categories">
        <div className="destination-heading">
          <p className="section-tag">FIND YOUR EXPERIENCE</p>
          <h2>Explore Travel Categories</h2>
          <p>Choose the kind of journey you love.</p>
        </div>

        <div className="category-grid">
          <Link to="/destinations" className="category-card">
            <span>🏖️</span>
            <h3>Beach Holidays</h3>
            <p>Relax and enjoy beautiful beaches.</p>
          </Link>

          <Link to="/destinations" className="category-card">
            <span>🏔️</span>
            <h3>Mountain Trips</h3>
            <p>Discover peaceful mountain escapes.</p>
          </Link>

          <Link to="/packages" className="category-card">
            <span>🛕</span>
            <h3>Spiritual Tours</h3>
            <p>Explore India's sacred destinations.</p>
          </Link>

          <Link to="/packages" className="category-card">
            <span>🌍</span>
            <h3>Adventure Trips</h3>
            <p>Make memories on exciting journeys.</p>
          </Link>
        </div>
      </section>

      {/* Promotional Section */}
      <section className="home-promo">
        <h2>Your Next Adventure Starts Here!</h2>
        <p>
          Explore amazing destinations and find a package
          for your next memorable journey.
        </p>

        <Link to="/packages" className="explore-btn">
          Discover Packages
        </Link>
      </section>

    </div>
  );
}

export default Home;
