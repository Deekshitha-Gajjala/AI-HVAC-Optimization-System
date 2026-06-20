import { FaCamera } from "react-icons/fa";

function CameraPanel({
  cameraOpen,
  peopleCount,
  onOpenCamera,
  onCloseCamera,
  videoRef,
  cameraError,
  cameraInfo,
  cameraLoading,
}) {
  return (
    <div className="camera-panel">
      <h2>Live Camera Feed</h2>

      <div className="camera-placeholder">
        {cameraOpen ? (
          <div className="video-wrapper">
            <video
              ref={videoRef}
              className="camera-video"
              autoPlay
              muted
              playsInline
            />
            <div className="camera-count-badge">{peopleCount} people</div>
          </div>
        ) : (
          <FaCamera size={80} />
        )}

        <p>{cameraOpen ? "Camera Connected" : "Camera Not Connected"}</p>
        {cameraLoading && <p className="camera-loading">Analyzing camera frame...</p>}
      </div>

      <div className="camera-actions">
        {cameraOpen ? (
          <button onClick={onCloseCamera} disabled={cameraLoading}>
            Close Camera
          </button>
        ) : (
          <button onClick={onOpenCamera} disabled={cameraLoading}>
            Open Camera
          </button>
        )}

        <p>
          <strong>People Detected:</strong> {peopleCount}
        </p>
      </div>

      {cameraInfo && (
        <div className="camera-status">
          <p><strong>Stream active:</strong> {cameraInfo.active ? "Yes" : "No"}</p>
          <p><strong>Video size:</strong> {cameraInfo.width} x {cameraInfo.height}</p>
          <p><strong>Tracks:</strong></p>
          <ul>
            {cameraInfo.tracks.map((track, index) => (
              <li key={index}>
                {track.kind} {track.label} / {track.readyState} / enabled: {track.enabled.toString()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {cameraError && <p className="camera-error">{cameraError}</p>}
    </div>
  );
}

export default CameraPanel;
