import React from "react";

const CompanyCard = ({ company }) => {
  return (
    <div className="card">
      <div className="card-title">{company.name}</div>
      <div className="card-subtext">📍 {company.location}</div>
      <div className="card-subtext">🏭 {company.industry}</div>
    </div>
  );
};

export default CompanyCard;
