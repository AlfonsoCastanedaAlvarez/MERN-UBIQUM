import React, { useEffect, useState } from "react";
import "./Estilos.css";
import { Link } from "react-router-dom";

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
    <div className="contenedorCities">

      <h1 className="titulo">Cities</h1>

      <input
        className="input-busqueda"
        type="text"
        placeholder="Search cities..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <div className="lista-ciudades">
        {filteredCities.map(city => (
          <div key={city._id}>
            <h2>{city.name}</h2>
            <p>{city.country}</p>
          </div>
        ))}
      </div>

      <Link to="/">
        <img
            src="/imagenes/homeIcon.png"
            alt="Go to cities"
            className="boton-imagen"
        />
      </Link>

    </div>
  );
}

export default Cities;