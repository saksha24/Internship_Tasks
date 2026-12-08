
import React, { useMemo, useState } from "react";
import { packages } from "../data";
import PackageList from "../components/PackageList";
import "../styles/Pages.css";

function Packages() {
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [duration, setDuration] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    "Family",
    "Adventure",
    "Heritage",
    "Nature",
    "International"
  ];

  const filteredPackages = useMemo(() => {
    let result = packages.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const price = Number(item.price);

      let matchesPrice = true;

      if (priceRange === "below-10000") {
        matchesPrice = price < 10000;
      } else if (priceRange === "10000-20000") {
        matchesPrice = price >= 10000 && price <= 20000;
      } else if (priceRange === "above-20000") {
        matchesPrice = price > 20000;
      }

      const days = parseInt(item.duration, 10);

      let matchesDuration = true;

      if (duration === "1-3") {
        matchesDuration = days >= 1 && days <= 3;
      } else if (duration === "4-5") {
        matchesDuration = days >= 4 && days <= 5;
      } else if (duration === "6-plus") {
        matchesDuration = days >= 6;
      }

      return matchesCategory && matchesPrice && matchesDuration;
    });

    if (sort === "price-asc") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "price-desc") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [category, priceRange, duration, sort]);

  const clearFilters = () => {
    setCategory("All");
    setPriceRange("All");
    setDuration("All");
    setSort("default");
  };

  return (
    <div className="page-container packages-page">
      <div className="page-banner">
        <h1>Our Tour Packages</h1>
        <p>Choose your perfect holiday package.</p>
      </div>

      {/* Category Filter */}
      <div className="filter-buttons">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "filter-active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Price, Duration and Sorting Filters */}
      <div className="package-filter-controls">
        <label>
          Price Range
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            <option value="All">All Prices</option>
            <option value="below-10000">Below ₹10,000</option>
            <option value="10000-20000">₹10,000 – ₹20,000</option>
            <option value="above-20000">Above ₹20,000</option>
          </select>
        </label>

        <label>
          Trip Duration
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            <option value="All">All Durations</option>
            <option value="1-3">1–3 Days</option>
            <option value="4-5">4–5 Days</option>
            <option value="6-plus">6+ Days</option>
          </select>
        </label>

        <label>
          Sort by Price
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>

        <button
          type="button"
          className="package-clear-btn"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </div>

      {/* Result Count */}
      <p className="result-count">
        Showing {filteredPackages.length} of {packages.length} packages
      </p>

      {/* Package List and Empty State */}
      <PackageList packages={filteredPackages} />
    </div>
  );
}

export default Packages;
