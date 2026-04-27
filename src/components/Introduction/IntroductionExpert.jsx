import "./Introduction.css";

function IntroductionExpert({ avatar, name, introduction }) {
  return (
    <li class="App-introduction">
      <img src={avatar} alt="Avatar" />
      <h3>{name}</h3>
      <p>{introduction}</p>
    </li>
  );
}

export default IntroductionExpert;
