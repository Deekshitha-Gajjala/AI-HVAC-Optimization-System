import os
from io import BytesIO

import gdown
import torch
from flask import Flask, jsonify, request
from PIL import Image
from torchvision import transforms

from models import vgg19

MODEL_DIR = os.path.join(os.path.dirname(__file__), "pretrained_models")
MODEL_PATH = os.path.join(MODEL_DIR, "model_nwpu.pth")
MODEL_URL = "https://drive.google.com/uc?id=1nnIHPaV9RGqK8JHL645zmRvkNrahD9ru"

app = Flask(__name__)


def download_model():
    os.makedirs(MODEL_DIR, exist_ok=True)
    if not os.path.exists(MODEL_PATH):
        print("Downloading DM-Count model weights...")
        gdown.download(MODEL_URL, MODEL_PATH, quiet=False)
        print("Model download complete.")


device = torch.device("cpu")
print("Loading DM-Count model...")

download_model()
model = vgg19()
model.load_state_dict(torch.load(MODEL_PATH, map_location=device))
model.eval()
print("DM-Count model loaded.")


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok"})


@app.route("/count", methods=["POST"])
def count_people():
    if "image" not in request.files:
        return jsonify({"error": "No image file provided."}), 400

    image_file = request.files["image"]
    try:
        image = Image.open(BytesIO(image_file.read())).convert("RGB")
    except Exception as exc:
        return jsonify({"error": "Unable to read the uploaded image.", "detail": str(exc)}), 400

    tensor = transforms.ToTensor()(image).unsqueeze(0).to(device)
    with torch.no_grad():
        density_map, _ = model(tensor)
    count = float(density_map.sum().item())
    return jsonify({"count": int(round(count))})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=False)
