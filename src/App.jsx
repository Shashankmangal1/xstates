import { useEffect, useState } from "react";

const dropdownStyle = {
  padding: "10px",
  width: "220px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "1px solid #999",
};

function App() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  
  useEffect(() => {
    fetch("https://location-selector.labs.crio.do/countries")
      .then((res) => res.json())
      .then((data) =>
        setCountries(Array.isArray(data) ? data : data?.countries ?? [])
      )
      .catch((error) => console.error("Error fetching data: ", error));
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setSelectedState("");
      setSelectedCity("");
      setStates([]);
      setCities([]);
    }, 0);

    if (selectedCountry) {
      fetch(
        `https://location-selector.labs.crio.do/country=${selectedCountry}/states`
      )
        .then((res) => res.json())
        .then((data) => setStates(Array.isArray(data) ? data : data?.states ?? []))
        .catch((error) => console.error("Error fetching data: ", error));
    }
  }, [selectedCountry]);

  useEffect(() => {
    setTimeout(() => setSelectedCity(""), 0);

    if (selectedState) {
      fetch(
        `https://location-selector.labs.crio.do/country=${selectedCountry}/state=${selectedState}/cities`
      )
        .then((res) => res.json())
        .then((data) => setCities(Array.isArray(data) ? data : data?.cities ?? []))
        .catch((error) => console.error("Error fetching data: ", error));
    }
  }, [selectedState, selectedCountry]);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "30px", fontSize: "40px" }}>Select Location</h1>

      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          style={dropdownStyle}
        >
            <option value="">Select Country</option>
            {(Array.isArray(countries) ? countries : []).map((country, idx) => {
              const value =
                country && typeof country === "object"
                  ? country.code ?? country.name
                  : country;
              const label = (country && country.name) || country || String(value);
              return (
                <option key={value ?? idx} value={value}>
                  {label}
                </option>
              );
            })}
        </select>

      
        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          disabled={!selectedCountry}
          style={dropdownStyle}
        >
          <option value="">Select State</option>
          {(Array.isArray(states) ? states : []).map((state, idx) => {
            const value =
              state && typeof state === "object" ? state.code ?? state.name : state;
            const label = (state && state.name) || state || String(value);
            return (
              <option key={value ?? idx} value={value}>
                {label}
              </option>
            );
          })}
        </select>

        
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={!selectedState}
          style={dropdownStyle}
        >
          <option value="">Select City</option>
          {(Array.isArray(cities) ? cities : []).map((city, idx) => {
            const value = city && typeof city === "object" ? city.code ?? city.name : city;
            const label = (city && city.name) || city || String(value);
            return (
              <option key={value ?? idx} value={value}>
                {label}
              </option>
            );
          })}
        </select>
      </div>

      
      {selectedCity && (
        <h2 style={{ marginTop: "30px" }}>
          You selected{" "}
          <strong>{selectedCity}</strong>, {selectedState}, {selectedCountry}
        </h2>
      )}
    </div>
  );
}

export default App;
