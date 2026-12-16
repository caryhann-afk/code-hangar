const counts = new Map();
let bad = 0;
let mode = null;
let position = null;
let lowest = 100;
let lastText = "";

let line = prompt();
while (line !== null) {
  try {
    const msg = JSON.parse(line);
    counts.set(msg.type, (counts.get(msg.type) ?? 0) + 1);
    switch (msg.type) {
      case "HEARTBEAT":
        if (msg.mode !== mode) {
          mode = msg.mode;
          console.log(`Mode changed to ${mode}`);
        }
        break;
      case "GPS":
        position = msg;
        break;
      case "BATTERY":
        lowest = Math.min(lowest, msg.pct);
        if (msg.pct < 30) console.log(`WARNING: Low battery ${msg.pct}%`);
        break;
      case "STATUSTEXT":
        lastText = msg.text;
        break;
    }
  } catch (err) {
    bad += 1;
  }
  line = prompt();
}

const parts = [];
for (const [type, n] of counts) parts.push(`${type} ${n}`);
console.log(`Messages: ${parts.join(", ")}`);
console.log(`Bad lines: ${bad}`);
console.log(`Last position: ${position.lat}, ${position.lng} at ${position.alt} m`);
console.log(`Lowest battery: ${lowest}%`);
console.log(`Last message from drone: ${lastText}`);
