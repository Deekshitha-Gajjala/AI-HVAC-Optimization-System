import { FaUsers, FaSnowflake, FaTemperatureHigh } from "react-icons/fa";

function StatusCards({ data }) {
  const occupancyLevel =
    data.peopleCount > 30 ? "HIGH" : data.peopleCount > 10 ? "MEDIUM" : "LOW";
  const occupancyDensity = (data.peopleCount / data.roomArea).toFixed(2);

  return (
    <div className="status-grid">
      <div className="status-card">
        <FaUsers size={35} />
        <h3>People Count</h3>
        <p>{data.peopleCount}</p>
      </div>

      <div className="status-card">
        <FaSnowflake size={35} />
        <h3>AC Status</h3>
        <p>{data.acStatus}</p>
      </div>

      <div className="status-card">
        <FaTemperatureHigh size={35} />
        <h3>Recommended Temp</h3>
        <p>{data.acStatus === "OFF" ? "OFF" : `${data.recommendedTemp}°C`}</p>
      </div>

      <div className="status-card">
        <h3>Occupancy Density</h3>
        <p>{occupancyDensity}</p>
      </div>

      <div className="status-card">
        <h3>Energy Saving</h3>
        <p>{data.energySaving}%</p>
      </div>
    </div>
  );
}

export default StatusCards;
