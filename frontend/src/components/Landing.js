import React from "react";
import Button from "react-bootstrap/Button";

function Landing() {
  return (
    <div className="container text-center mt-5">
      <h1>Travel App</h1>
      <p>Welcome to the landing page</p>

      <Button variant="primary">
        Start
      </Button>
    </div>
  );
}

export default Landing;