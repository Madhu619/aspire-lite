import React from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import MainComponent from "./components/MainComponent/MainComponent";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <MainComponent />
    </div>
  );
}

export default App;
