import "./Footer.css";
import TabButton from "../TabButton/TabButton.jsx";

function Footer() {
  return (
    <div className="footer">
      <h2>Examples</h2>

      <div className="footer-tabs">
        <TabButton>Components</TabButton>
        <TabButton>JSX</TabButton>
        <TabButton>Props</TabButton>
        <TabButton>State</TabButton>
      </div>
    </div>
  );
}

export default Footer;
