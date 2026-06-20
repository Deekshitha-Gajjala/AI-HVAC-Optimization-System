function IndoorPanel({ data }) {
  return (
    <div className="panel">

      <h2>Indoor Environment</h2>

      <div className="panel-grid">

        <div className="metric">
          <h3>Temperature</h3>
          <p>{data.indoorTemp}°C</p>
        </div>

        <div className="metric">
          <h3>Humidity</h3>
          <p>{data.indoorHumidity}%</p>
        </div>

      </div>

    </div>
  );
}

export default IndoorPanel;