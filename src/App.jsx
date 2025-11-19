import { useState, useEffect } from "react";
import Filters from "./components/Filters";
import CompanyCard from "./components/CompanyCard";
import CompanyTable from "./components/CompanyTable";
import ToggleView from "./components/ToggleView";
import companiesData from "./data/companies.json";
import "./styles/main.css";

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [view, setView] = useState("cards");

  useEffect(() => {
    setCompanies(companiesData);
  }, []);

  const locations = [...new Set(companiesData.map(c => c.location))];
  const industries = [...new Set(companiesData.map(c => c.industry))];

  const filtered = companies.filter((c) => {
    return (
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (location ? c.location === location : true) &&
      (industry ? c.industry === industry : true)
    );
  });

  return (
    <div className="container">
      <h1 style={{ marginBottom: "20px" }}>Companies Directory</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        locations={locations}
        industries={industries}
      />

      <ToggleView view={view} setView={setView} />

      {view === "cards" ? (
        <div className="cards-grid">
          {filtered.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      ) : (
        <CompanyTable companies={filtered} />
      )}
    </div>
  );
}

export default App;

