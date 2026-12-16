const name = "Bolt";
const battery = 87;
const volts = 12.3312;

console.log(`Drone: ${name}`);
console.log(`Battery: ${battery}% (${volts.toFixed(2)} V)`);
console.log(`Flight time left: ${Math.floor(battery / 5)} minutes`);
