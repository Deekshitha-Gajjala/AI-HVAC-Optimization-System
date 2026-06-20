import cv2
import requests
import time

API_URL = "http://127.0.0.1:5001/count"

camera = cv2.VideoCapture(0)

print("Camera Service Started")

while True:

    ret, frame = camera.read()

    if not ret:
        print("Camera Error")
        time.sleep(10)
        continue

    cv2.imwrite("capture.jpg", frame)

    with open("capture.jpg", "rb") as img:

        response = requests.post(
            API_URL,
            files={"image": img}
        )

        print(response.json())

    time.sleep(10)