import React, { useState } from "react";

export default function About() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <>
      <div className="container my-5">
        <h2>About Us</h2>
        <p>
          Welcome to our text utility app! We provide a simple and efficient way
          to manipulate text.
        </p>
      </div>
    </>
  );
}
