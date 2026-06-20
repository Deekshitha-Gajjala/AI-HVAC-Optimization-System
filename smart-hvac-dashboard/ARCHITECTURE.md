# SMART HVAC SYSTEM Architecture

This project follows the architecture below:

```
                    SMART HVAC SYSTEM
┌─────────────────────────────────────────────────────┐
│                  Raspberry Pi 4/5                  │
└─────────────────────────────────────────────────────┘

          ┌───────────────────────┐
          │ Pi Camera Rev 1.3     │
          └──────────┬────────────┘
                     │
                     ▼
          ┌───────────────────────┐
          │ DM-Count Model        │
          │ (People Detection)    │
          └──────────┬────────────┘
                     │
                     ▼
          Occupancy Count

─────────────────────────────────────────────────────

          ┌───────────────────────┐
          │ DHT22 Sensor          │
          └──────────┬────────────┘
                     │
                     ▼
            Indoor Temperature
            Indoor Humidity

─────────────────────────────────────────────────────

          ┌───────────────────────┐
          │ OpenWeather API       │
          └──────────┬────────────┘
                     │
                     ▼
            Outdoor Temperature
            Outdoor Humidity

─────────────────────────────────────────────────────

          Occupancy
          Indoor Temp
          Indoor Humidity
          Outdoor Temp
          Outdoor Humidity
                     │
                     ▼

          ┌───────────────────────┐
          │ HVAC Decision Model   │
          └──────────┬────────────┘
                     │
                     ▼

            Recommended AC Temp
            AC Status
            Crowd Density

─────────────────────────────────────────────────────

          ┌───────────────────────┐
          │ Node.js Backend       │
          └──────────┬────────────┘
                     │
                     ▼
          ┌───────────────────────┐
          │ React Dashboard       │
          └───────────────────────┘
```

## Components

- `DM-COUNT-LIVE/api_server.py`: Flask endpoint for uploading camera frames and returning occupancy counts using DM-Count.
- `smart-hvac-dashboard/backend/server.js`: Node.js decision backend that fetches weather, receives indoor sensor values, computes HVAC recommendations, and serves the dashboard data.
- `smart-hvac-dashboard/frontend/src/App.jsx`: React dashboard that sends camera count, indoor temperature, indoor humidity, and location to the backend.
- `smart-hvac-dashboard/frontend/src/components`: UI panels for occupancy, indoor/outdoor measurements, decision output, and camera controls.

## Data flow

1. Pi Camera sends images to `DM-Count` for occupancy detection.
2. DHT22 sensor provides indoor temperature and humidity.
3. Backend fetches outdoor weather with OpenWeather API.
4. HVAC decision model computes recommended temperature and AC status.
5. React dashboard displays current occupancy, indoor/outdoor conditions, and HVAC recommendations.
