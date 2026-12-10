export default function BlueprintHeading({ label, children }) {
  return (
    <div className="blueprint-heading">
      <p className="edge-label">{label}</p>
      <h2>{children}</h2>
    </div>
  );
}
