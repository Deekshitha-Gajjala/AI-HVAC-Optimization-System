function LocationPanel({
  pendingLocation,
  pendingIndoorTemp,
  pendingIndoorHumidity,
  onLocationChange,
  onIndoorTempChange,
  onIndoorHumidityChange,
  onSubmit,
}) {
  return (
    <div className="panel">
      <h2>Location & Sensor Data</h2>

      <div className="panel-grid">
        <div className="metric" style={{ width: "100%" }}>
          <h3>Location</h3>
          <input
            type="text"
            value={pendingLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="Hyderabad, Telangana"
          />
        </div>

        <div className="metric" style={{ width: "48%" }}>
          <h3>Indoor Temp (°C)</h3>
          <input
            type="number"
            min="0"
            max="50"
            value={pendingIndoorTemp}
            onChange={(e) => onIndoorTempChange(e.target.value)}
            placeholder="24"
          />
        </div>

        <div className="metric" style={{ width: "48%" }}>
          <h3>Indoor Humidity (%)</h3>
          <input
            type="number"
            min="0"
            max="100"
            value={pendingIndoorHumidity}
            onChange={(e) => onIndoorHumidityChange(e.target.value)}
            placeholder="55"
          />
        </div>
      </div>

      <button onClick={onSubmit}>Update Location & Sensors</button>
    </div>
  );
}

export default LocationPanel;
