function OutdoorPanel({ data }) {
  return (
    <div className="panel">

      <h2>Outdoor Environment</h2>

      <div className="panel-grid">

        <div className="metric">
          <h3>Temperature</h3>
          <p>{data.outdoorTemp}°C</p>
        </div>

        <div className="metric">
          <h3>Humidity</h3>
          <p>{data.outdoorHumidity}%</p>
        </div>

        <div className="metric">
          <h3>Condition</h3>
          <p>{data.weatherDescription ?? "Unknown"}</p>
        </div>

        <div className="metric">
          <h3>Location</h3>
          <p>{data.weatherLocation ?? "Hyderabad, Telangana"}</p>
        </div>

      </div>

    </div>
  );
}

export default OutdoorPanel;