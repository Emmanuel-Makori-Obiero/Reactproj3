import React from "react";
import { Navbar } from "./Divs/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <div>
        <h1 className="text-blue-500 font-sans text-5xl tracking-wider">
          Hello there react
        </h1>
        <h1>This Project belongs to Emmanuel</h1>
      </div>
    </>
  );
};

export default App;
