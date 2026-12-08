
import React from "react";
import PackageCard from "./PackageCard";

function PackageList({ packages = [] }) {
  return (
    <div className="card-grid">
      {packages.length > 0 ? (
        packages.map((travelPackage) => (
          <PackageCard
            key={travelPackage.id}
            travelPackage={travelPackage}
          />
        ))
      ) : (
        <div className="no-results">
          <h3>No Packages Available</h3>
          <p>
            Currently, there are no tour packages available.
            Please check back later.
          </p>
        </div>
      )}
    </div>
  );
}

export default PackageList;
