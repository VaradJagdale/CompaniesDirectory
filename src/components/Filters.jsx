import React from "react";

const Filters = ({ search, setSearch, location, setLocation, industry, setIndustry, locations, industries }) => {
  return (
    <div className="filters-box">
      <input
        className="input"
        type="text"
        placeholder="Search company name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select className="select" value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>

      <select className="select" value={industry} onChange={(e) => setIndustry(e.target.value)}>
        <option value="">All Industries</option>
        {industries.map((ind) => (
          <option key={ind} value={ind}>{ind}</option>
        ))}
      </select>
    </div>
  );
};

export default Filters;
