import Header from "./components/Header/Header.jsx";
import MainContent from "./components/MainContent/MainContent.jsx";
import TabButton from "./components/TabButton/TabButton.jsx";
import "./App.css";

import { useState } from "react";

function App() {
  const [selectedTab, setSelectedTab] = useState("Please click a tab");

  function handleClick(selectedButton) {
    setSelectedTab(selectedButton);
  }

  return (
    <div class="app-container">
      <Header />
      <div class="container">
        <MainContent />
        <div className="footer">
          <h2>Examples</h2>

          <div className="footer-tabs">
            <TabButton onSelect={() => handleClick("Components")}>
              Components
            </TabButton>
            <TabButton onSelect={() => handleClick("JSX")}>JSX</TabButton>
            <TabButton onSelect={() => handleClick("Props")}>Props</TabButton>
            <TabButton onSelect={() => handleClick("State")}>State</TabButton>
          </div>
          <h2>{selectedTab}</h2>
        </div>
      </div>
    </div>
  );
}

export default App;
