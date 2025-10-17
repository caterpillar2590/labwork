const { celsiusToFahrenheit, fahrenheitToCelsius } = require('./converter');

// Helper to compare floating point numbers
function isClose(actual, expected, tolerance = 0.001) {
  return Math.abs(actual - expected) < tolerance;
}

// Test 1: 0°C -> 32°F
if (celsiusToFahrenheit(0) === 32) {
  console.log("Test Passed: 0°C -> 32°F");
} else {
  console.log("Test Failed: 0°C -> 32°F");
}

// Test 2: 100°C -> 212°F
if (celsiusToFahrenheit(100) === 212) {
  console.log("Test Passed: 100°C -> 212°F");
} else {
  console.log("Test Failed: 100°C -> 212°F");
}

// Test 3: 212°F -> 100°C
if (isClose(fahrenheitToCelsius(212), 100)) {
  console.log("Test Passed: 212°F -> 100°C");
} else {
  console.log("Test Failed: 212°F -> 100°C");
}
