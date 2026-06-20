#!/bin/bash

# Raspberry Pi setup for the Smart HVAC export package
set -e

sudo apt update
sudo apt install -y nodejs npm python3 python3-venv python3-pip

cd "$(dirname "$0")/dm-count"
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo "\nDM-Count dependencies installed. Now install Node.js dependencies."
cd ../backend
npm install

echo "\nNode backend dependencies installed. Install frontend dependencies next:"
cd ../frontend
npm install

echo "\nSetup complete. You can start services as described in README.md."
