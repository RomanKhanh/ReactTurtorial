import { experts } from "../../../myData.js";
import "./MainContent.css";
import IntroductionExpert from "../Introduction/IntroductionExpert.jsx";

function MainContent() {
  return (
    <div class="App-main">
      <h2>Main Content</h2>
      <ul class="Introduction-list">
        {experts.map((expert, index) => (
          <IntroductionExpert key={index} {...expert} />
        ))}
      </ul>
    </div>
  );
}
export default MainContent;
