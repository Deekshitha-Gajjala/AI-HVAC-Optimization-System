function DecisionPanel({ data }) {
  const density = (data.peopleCount / data.roomArea).toFixed(2);

  return (
    <div className="decision-panel">
      <h2>DM Model Recommendation</h2>

      <div className="recommend-temp">
        {data.acStatus === "OFF" ? "OFF" : `${data.recommendedTemp}\u00B0C`}
      </div>

      <div className="decision-details">
        <p>
          <strong>Room Area:</strong> {data.roomArea} m\u00B2
        </p>

        <p>
          <strong>People Count:</strong> {data.peopleCount}
        </p>

        <p>
          <strong>Occupancy Density:</strong> {density}
        </p>

        <p>
          <strong>Occupancy Rate:</strong> {data.occupancyRate}%
        </p>

        <p>
          <strong>Energy Saving:</strong> {data.energySaving}%
        </p>

        <p>
          <strong>AC Status:</strong> {data.acStatus}
        </p>
      </div>

      <div className="decision-reasons">
        <h3>Decision Reasons</h3>
        <ul>
          {data.reason?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DecisionPanel;
