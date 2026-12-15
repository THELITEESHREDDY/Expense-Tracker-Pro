import "./Loader.css";

export default function Loader({ label = "Loading..." }) {
  return (
    <div className="loader-wrap">
      <div className="loader-spinner" />
      <p>{label}</p>
    </div>
  );
}
