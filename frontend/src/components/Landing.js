import React from "react";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import "./Estilos.css";

function Landing() {
  return (

    <div>
      <div className="img">
        <img 
        src="/imagenes/MYtineraryLogo.png"
        className="logo"
      />
      </div>

       <div className="contenedor">
     <h1 className="titulo">Travel App</h1>
     <img 
        src="/imagenes/avion.jpg"
        className="avion"
      />
      <p className="texto">Go to Cities</p>

      <Link to="/cities">
        <img
            src="/imagenes/circled-right-2.png"
            alt="Go to cities"
            className="boton-imagen"
        />
      </Link>
      </div>
    </div>
  );
}

export default Landing;