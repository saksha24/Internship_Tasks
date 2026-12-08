
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Cards.css";

function PackageCard({ travelPackage }) {
  return (
    <div className="package-card">

      <div className="card-image">
        <img
          src={travelPackage.image}
          alt={travelPackage.name}
          loading="lazy"
        />
      </div>

      <div className="card-content">

        <span className="category">
          {travelPackage.category}
        </span>

        <h3>{travelPackage.name}</h3>

        <div className="package-meta">
          <p>📍 {travelPackage.destination}</p>
          <p>🗓 {travelPackage.duration}</p>
        </div>

        <p>{travelPackage.description}</p>

        <div className="package-highlights">
          <h4>Package Highlights</h4>

          <ul>
            {travelPackage.inclusions?.slice(0, 3).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card-bottom">
          <strong>
            ₹{Number(travelPackage.price || 0).toLocaleString("en-IN")}
          </strong>

          <Link to={`/packages/${travelPackage.slug}`}>
            View Details →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default PackageCard;
