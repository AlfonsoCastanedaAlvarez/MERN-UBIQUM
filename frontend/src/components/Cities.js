import React, { useEffect, useState } from "react";

function Cities() {

  const [cities, setCities] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/cities/all")
      .then(res => res.json())
      .then(data => {
        setCities(data);
      })
      .catch(err => console.log(err));
  }, []);

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().startsWith(filter.toLowerCase())
  );

  return (
    <div>
      <h1>Cities</h1>

      <input
        type="text"
        placeholder="Filter cities..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <ul>
        {filteredCities.map(city => (
          <li key={city._id}>
            {city.name} - {city.country}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Cities;