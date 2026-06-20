# Raspberry Pi Export Package

This folder contains a ready-to-transfer Raspberry Pi deployment package for the Smart HVAC dashboard and DM-Count occupancy service.

## Included folders

- `backend/` — Node.js HVAC decision backend
- `frontend/` — React dashboard app
- `dm-count/` — Python DM-Count occupancy server

## Setup

1. Copy the entire `raspberry-pi-export` folder to your Raspberry Pi.
2. Install required system packages:

```bash
sudo apt update
sudo apt install -y nodejs npm python3 python3-venv python3-pip
```

3. Configure the backend API key:

```bash
cd raspberry-pi-export/backend
cp .env.example .env
# edit .env and set OPENWEATHER_API_KEY
```

4. Install Python dependencies for DM-Count:

```bash
cd ../dm-count
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

5. Install Node dependencies:

```bash
cd ../backend
npm install
cd ../frontend
npm install
```

## Running the services

Use separate terminal sessions to start each component:

```bash
# DM-Count service
cd raspberry-pi-export/dm-count
source venv/bin/activate
python api_server.py

# Backend service
cd raspberry-pi-export/backend
npm start

# Frontend app
cd raspberry-pi-export/frontend
npm run dev
```

## Notes

- Backend listens on `http://localhost:5000`
- DM-Count service listens on `http://localhost:5001`
- Frontend is configured to call those local endpoints
- `dm-count/api_server.py` will download model weights automatically if needed
