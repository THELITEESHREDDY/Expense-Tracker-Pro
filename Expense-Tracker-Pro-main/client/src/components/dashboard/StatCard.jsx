import "./StatCard.css";

// `gradient` (true by default) renders a CRED/Razorpay-style colored
// gradient stat card; pass gradient={false} for the flat outlined style.
export default function StatCard({ label, value, icon, accent = "primary", gradient = true }) {
  return (
    <div className={`card stat-card ${gradient ? `stat-card-gradient stat-card-${accent}` : ""}`}>
      <div className={`stat-icon stat-icon-${accent}`}>{icon}</div>
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}
