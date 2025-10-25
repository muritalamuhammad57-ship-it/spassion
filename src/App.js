import React from "react";
import './App.css';



function App() {
  return (
    <div className="">

      <nav className="">
        <h1 className="">
          S-Passion <span className="">Academy</span>
        </h1>
        <ul className="">
          <li className="">Home</li>
          <li className="">Courses</li>
          <li className="">Shop</li>
          <li className="">Contact</li>
        </ul>
      </nav>

      {/*Hero Section */}
      <div></div>

      {/* Footer */}
      <footer className="">
        <p className="">
          © {new Date().getFullYear()} S-Passion Computers Academy. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
