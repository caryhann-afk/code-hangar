const flights = [12, 24, 31, 5, 27, 13];

console.log(`Flights: ${flights.length}`);
console.log(`Total: ${flights.reduce((sum, m) => sum + m, 0)} minutes`);
console.log(`Long flights: ${flights.filter((m) => m >= 20).join(", ")}`);
console.log(`Short flights: ${flights.filter((m) => m < 20).length}`);
console.log(`In hours: ${flights.map((m) => (m / 60).toFixed(1)).join(", ")}`);
