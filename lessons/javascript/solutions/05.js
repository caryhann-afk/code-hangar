const fleet = [];
let line = prompt();
while (line !== null) {
  fleet.push(JSON.parse(line));
  line = prompt();
}

fleet.sort((a, b) => b.battery - a.battery);
for (const d of fleet) {
  console.log(`${d.name}: ${d.battery}%${d.battery < 30 ? " (charge)" : ""}`);
}

const low = fleet.filter((d) => d.battery < 30).map((d) => d.name);
console.log(`Need charging: ${low.join(", ")}`);

const total = fleet.reduce((sum, d) => sum + d.battery, 0);
console.log(JSON.stringify({ drones: fleet.length, average: Math.floor(total / fleet.length) }));
