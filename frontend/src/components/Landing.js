import React from "react";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="container text-center mt-5">
      <h1>Travel App</h1>
      <p>Welcome to the landing page</p>

      <Link to="/cities">
        <Button variant="primary">
          Start
        </Button>
      </Link>
      
    </div>
  );
}

export default Landing;