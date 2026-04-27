import "./TabButton.css";

export default function TabButton({ children, onSelect }) {
  return (
    <button className="tab" onClick={onSelect}>
      {children}
    </button>
  );
}
