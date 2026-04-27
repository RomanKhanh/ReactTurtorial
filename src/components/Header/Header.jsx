import pic1 from "../../assets/hero.png";
import "./Header.css";

function Header() {
  return (
    <header class="App-header">
      <img src={pic1} alt="Logo" />
      <h1>My App</h1>
      <p>Demo my app</p>
    </header>
  );
}

export default Header;
