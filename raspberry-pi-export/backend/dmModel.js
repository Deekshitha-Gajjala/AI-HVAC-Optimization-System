function calculateRecommendedTemp({
  roomArea,
  peopleCount,
  indoorTemp,
  indoorHumidity,
  outdoorTemp,
  outdoorHumidity,
}) {
  if (peopleCount === 0) {
    return {
      recommendedTemp: null,
      acStatus: "OFF",
    };
  }

  let acTemp = 24;

  // Occupancy adjustment
  if (peopleCount > 75) {
    acTemp -= 5;
  } else if (peopleCount > 50) {
    acTemp -= 4;
  } else if (peopleCount > 30) {
    acTemp -= 3;
  } else if (peopleCount > 15) {
    acTemp -= 2;
  } else if (peopleCount > 5) {
    acTemp -= 1;
  }

  // Indoor temperature adjustment
  if (indoorTemp > 30) {
    acTemp -= 3;
  } else if (indoorTemp > 27) {
    acTemp -= 2;
  } else if (indoorTemp > 24) {
    acTemp -= 1;
  } else if (indoorTemp < 22) {
    acTemp += 2;
  }

  // Indoor humidity adjustment
  if (indoorHumidity > 75) {
    acTemp -= 2;
  } else if (indoorHumidity > 60) {
    acTemp -= 1;
  } else if (indoorHumidity < 40) {
    acTemp += 1;
  }

  // Outdoor temperature adjustment
  if (outdoorTemp > 35) {
    acTemp -= 1;
  } else if (outdoorTemp < 25) {
    acTemp += 1;
  }

  // Outdoor humidity adjustment
  if (outdoorHumidity > 80) {
    acTemp -= 1;
  }

  acTemp = Math.max(18, Math.min(acTemp, 28));

  return {
    recommendedTemp: acTemp,
    acStatus: "ON",
  };
}

module.exports = calculateRecommendedTemp;
