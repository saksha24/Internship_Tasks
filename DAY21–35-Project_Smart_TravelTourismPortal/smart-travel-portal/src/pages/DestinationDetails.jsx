
import React from "react";
import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";
import "../styles/PackageDetails.css";

function DestinationDetails({ favorites = [], toggleFavorite }) {
  const { slug } = useParams();

  const destination = destinations.find(
    (item) => item.slug === slug
  );

  if (!destination) {
    return (
      <div className="page-container">
        <div className="not-found-content">
          <h1>Destination Not Found</h1>
          <p>
            Sorry, we could not find the destination you are
            looking for.
          </p>
          <Link to="/destinations" className="back-btn">
            Explore Destinations
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(destination.id);

  // Safe default values for optional destination data
  const travelInfo = destination.travelInfo || {};

  const attractions = Array.isArray(destination.attractions)
    ? destination.attractions
    : [];

  const activities = Array.isArray(destination.activities)
    ? destination.activities
    : [];

  const price = Number(destination.price || 0);

  return (
    <div className="package-details-page">

      {/* Destination Hero */}
      <section className="destination-hero">
        <img
          src={destination.image || "https://placehold.co/1200x600?text=Destination"}
          alt={destination.name || "Destination"}
          className="destination-hero-image"
        />

        <div className="destination-hero-overlay">
          <span>{destination.category || "Travel"}</span>
          <h1>{destination.name}</h1>
          <p>{destination.country || "Country information unavailable"}</p>
          <p>⭐ {destination.rating || "N/A"} Rating</p>
        </div>
      </section>

      <div className="destination-details-container">

        {/* Overview */}
        <section className="destination-overview">
          <div>
            <p className="details-eyebrow">
              EXPLORE DESTINATION
            </p>

            <h2>Discover {destination.name}</h2>

            <p>
              {destination.description ||
                "Explore this beautiful destination and enjoy your trip."}
            </p>
          </div>

          <button
            type="button"
            className="favorite-btn"
            onClick={() => toggleFavorite?.(destination.id)}
          >
            {isFavorite
              ? "❤️ Remove Favorite"
              : "🤍 Add to Favorites"}
          </button>
        </section>

        {/* Destination Information */}
        <section className="destination-info-grid">

          <div className="destination-info-card">
            <span>Estimated Budget</span>
            <h3>₹{price.toLocaleString("en-IN")}</h3>
          </div>

          <div className="destination-info-card">
            <span>Trip Duration</span>
            <h3>{destination.duration || "Not specified"}</h3>
          </div>

          <div className="destination-info-card">
            <span>Best Time to Visit</span>
            <h3>{destination.bestTime || "Not specified"}</h3>
          </div>

          <div className="destination-info-card">
            <span>Rating</span>
            <h3>⭐ {destination.rating || "N/A"}/5</h3>
          </div>

        </section>

        {/* Tourist Attractions */}
        <section className="destination-section">
          <h2>Top Tourist Attractions</h2>

          {attractions.length > 0 ? (
            <div className="destination-list-grid">
              {attractions.map((place, index) => (
                <div
                  className="destination-list-item"
                  key={index}
                >
                  <span>📍</span>
                  <strong>{place}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p>Attraction information is not available.</p>
          )}
        </section>

        {/* Popular Activities */}
        <section className="destination-section">
          <h2>Popular Activities</h2>

          {activities.length > 0 ? (
            <div className="destination-list-grid">
              {activities.map((activity, index) => (
                <div
                  className="destination-list-item"
                  key={index}
                >
                  <span>🎯</span>
                  <strong>{activity}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p>Activity information is not available.</p>
          )}
        </section>

        {/* Travel Information */}
        <section className="destination-section travel-information">
          <h2>Travel Information</h2>

          <div className="travel-info-item">
            <span>✈️ Transportation</span>
            <p>
              {travelInfo.transport ||
                "Transport information not available"}
            </p>
          </div>

          <div className="travel-info-item">
            <span>🛬 Nearest Airport</span>
            <p>
              {travelInfo.airport ||
                "Airport information not available"}
            </p>
          </div>

          <div className="travel-info-item">
            <span>🚕 Local Transportation</span>
            <p>
              {travelInfo.localTransport ||
                "Local transportation information not available"}
            </p>
          </div>

          <div className="travel-info-item">
            <span>💡 Travel Tips</span>
            <p>
              {travelInfo.tips ||
                "Travel tips are not available"}
            </p>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="destination-bottom-actions">

          <Link
            to="/destinations"
            className="back-btn"
          >
            ← Back to Destinations
          </Link>

          <Link
            to={`/contact?destination=${encodeURIComponent(destination.name)}`}
            className="book-btn"
          >
            Plan Your Trip
          </Link>

        </div>

      </div>
    </div>
  );
}

export default DestinationDetails;
