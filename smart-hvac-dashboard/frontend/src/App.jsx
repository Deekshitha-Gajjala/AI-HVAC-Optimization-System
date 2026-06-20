import { useEffect, useRef, useState } from "react";

import Header from "./components/Header";
import StatusCards from "./components/StatusCards";
import IndoorPanel from "./components/IndoorPanel";
import OutdoorPanel from "./components/OutdoorPanel";
import DecisionPanel from "./components/DecisionPanel";
import ChartsPanel from "./components/ChartsPanel";
import CameraPanel from "./components/CameraPanel";
import LocationPanel from "./components/LocationPanel";

import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [peopleCount, setPeopleCount] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [cameraInfo, setCameraInfo] = useState(null);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [weatherLocation, setWeatherLocation] = useState("Hyderabad, Telangana");
  const [pendingLocation, setPendingLocation] = useState("Hyderabad, Telangana");
  const [pendingIndoorTemp, setPendingIndoorTemp] = useState("24");
  const [pendingIndoorHumidity, setPendingIndoorHumidity] = useState("55");
  const [indoorTemp, setIndoorTemp] = useState(24);
  const [indoorHumidity, setIndoorHumidity] = useState(55);

  const videoRef = useRef(null);
  const cameraIntervalRef = useRef(null);
  const streamRef = useRef(null);

  const fetchDashboard = async (
    count = 0,
    location = weatherLocation,
    temp = indoorTemp,
    humidity = indoorHumidity
  ) => {
    try {
      const params = new URLSearchParams();
      params.append("peopleCount", count.toString());
      if (location) params.append("location", location);
      params.append("indoorTemp", temp.toString());
      params.append("indoorHumidity", humidity.toString());

      const response = await fetch(
        `http://localhost:5000/api/dashboard?${params.toString()}`
      );
      const payload = await response.json();
      setData(payload);
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
    }
  };

  useEffect(() => {
    if (typeof peopleCount === "number") {
      fetchDashboard(peopleCount, weatherLocation, indoorTemp, indoorHumidity);
    }
  }, [peopleCount, weatherLocation, indoorTemp, indoorHumidity]);

  useEffect(() => {
    fetchDashboard(0, weatherLocation, indoorTemp, indoorHumidity);
    return () => {
      if (cameraIntervalRef.current) {
        clearInterval(cameraIntervalRef.current);
      }
    };
  }, []);

  const captureFrameBlob = () => {
    return new Promise((resolve) => {
      const video = videoRef.current;
      if (!video) return resolve(null);

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(resolve, "image/jpeg", 0.7);
    });
  };

  const fetchCameraCount = async (blob) => {
    if (!blob) return;

    try {
      setCameraLoading(true);
      const formData = new FormData();
      formData.append("image", blob, "frame.jpg");

      const response = await fetch("http://localhost:5001/count", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        throw new Error("DM-Count server returned an error");
      }
      const result = await response.json();
      if (typeof result.count === "number") {
        setPeopleCount(result.count);
        setCameraError("");
      } else {
        setCameraError("Invalid response from DM-Count server.");
      }
    } catch (error) {
      setCameraError("Camera count error: " + error.message);
    } finally {
      setCameraLoading(false);
    }
  };

  const startCameraLoop = () => {
    if (cameraIntervalRef.current) {
      clearInterval(cameraIntervalRef.current);
    }

    cameraIntervalRef.current = window.setInterval(async () => {
      const blob = await captureFrameBlob();
      if (blob) {
        await fetchCameraCount(blob);
      }
    }, 2500);
  };

  const onOpenCamera = async () => {
    try {
      setCameraError("");
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = mediaStream;
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setCameraOpen(true);
      setCameraInfo({
        active: true,
        width: mediaStream.getVideoTracks()[0]?.getSettings()?.width || 640,
        height: mediaStream.getVideoTracks()[0]?.getSettings()?.height || 480,
        tracks: mediaStream.getTracks().map((track) => ({
          kind: track.kind,
          label: track.label,
          readyState: track.readyState,
          enabled: track.enabled,
        })),
      });
      startCameraLoop();
    } catch (error) {
      setCameraError("Unable to open camera: " + error.message);
    }
  };

  const onLocationSubmit = async () => {
    const normalized = pendingLocation.trim() || "Hyderabad, Telangana";
    const tempValue = Number(pendingIndoorTemp);
    const humidityValue = Number(pendingIndoorHumidity);

    setWeatherLocation(normalized);
    setIndoorTemp(Number.isFinite(tempValue) ? tempValue : 24);
    setIndoorHumidity(Number.isFinite(humidityValue) ? humidityValue : 55);

    await fetchDashboard(
      peopleCount ?? 0,
      normalized,
      Number.isFinite(tempValue) ? tempValue : 24,
      Number.isFinite(humidityValue) ? humidityValue : 55
    );
  };

  const onCloseCamera = () => {
    if (cameraIntervalRef.current) {
      clearInterval(cameraIntervalRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
    setCameraInfo(null);
  };

  if (!data) return <h1>Loading...</h1>;

  const isCameraActive = cameraOpen && typeof peopleCount === "number";
  const currentCameraCount = peopleCount ?? 0;
  const mergedData = {
    ...data,
    peopleCount: isCameraActive ? peopleCount : data.peopleCount,
  };

  return (
    <div className="dashboard">
      <Header />
      <StatusCards data={mergedData} />
      <CameraPanel
        cameraOpen={cameraOpen}
        peopleCount={currentCameraCount}
        onOpenCamera={onOpenCamera}
        onCloseCamera={onCloseCamera}
        videoRef={videoRef}
        cameraError={cameraError}
        cameraInfo={cameraInfo}
        cameraLoading={cameraLoading}
      />
      <LocationPanel
        pendingLocation={pendingLocation}
        pendingIndoorTemp={pendingIndoorTemp}
        pendingIndoorHumidity={pendingIndoorHumidity}
        onLocationChange={setPendingLocation}
        onIndoorTempChange={setPendingIndoorTemp}
        onIndoorHumidityChange={setPendingIndoorHumidity}
        onSubmit={onLocationSubmit}
      />

      <div className="environment-section">
        <IndoorPanel data={mergedData} />
        <OutdoorPanel data={mergedData} />
      </div>

      <DecisionPanel data={mergedData} />
      <ChartsPanel />
    </div>
  );
}

export default App;
