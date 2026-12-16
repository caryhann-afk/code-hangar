function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class DroneState {
  constructor(name) {
    this.name = name;
    this.mode = "?";
    this.armed = false;
    this.alt = 0;
    this.speed = 0;
    this.battery = 100;
    this.alerts = 0;
  }

  get bar() {
    const filled = Math.round(this.battery / 10);
    return "#".repeat(filled) + ".".repeat(10 - filled);
  }
}

const fleet = new Map();
let bad = 0;

function alert(state, text) {
  state.alerts += 1;
  console.log(`ALERT ${state.name}: ${text}`);
}

function handle(msg) {
  let state = fleet.get(msg.drone);
  if (!state) {
    state = new DroneState(msg.drone);
    fleet.set(msg.drone, state);
  }

  switch (msg.type) {
    case "HEARTBEAT":
      if (msg.mode === "RTL" && state.mode !== "RTL") alert(state, "switched to RTL");
      if (state.armed && !msg.armed && state.alt > 0) {
        alert(state, `disarmed in the air at ${state.alt} m`);
      }
      state.mode = msg.mode;
      state.armed = msg.armed;
      break;
    case "GPS":
      state.alt = msg.alt;
      state.speed = msg.speed;
      break;
    case "BATTERY":
      state.battery = msg.pct;
      if (msg.pct < 25) alert(state, `battery ${msg.pct}%`);
      break;
  }
}

function readMessages() {
  const messages = [];
  let line = prompt();
  while (line !== null) {
    try {
      messages.push(JSON.parse(line));
    } catch (err) {
      bad += 1;
    }
    line = prompt();
  }
  return messages;
}

async function replay(messages) {
  for (const msg of messages) {
    await sleep(10);
    handle(msg);
  }
}

function drawDashboard() {
  console.log();
  console.log("NAME  MODE    ARMED  ALT  SPEED  BATTERY");
  for (const d of fleet.values()) {
    console.log(
      d.name.padEnd(6) +
        d.mode.padEnd(8) +
        (d.armed ? "yes" : "no").padEnd(7) +
        String(d.alt).padStart(3) +
        String(d.speed).padStart(7) +
        `  [${d.bar}] ${d.battery}%`
    );
  }
}

const messages = readMessages();
console.log(`Replaying ${messages.length} messages (${bad} bad line skipped)`);
await replay(messages);
drawDashboard();

const drones = [...fleet.values()];
const alerted = drones.filter((d) => d.alerts > 0).sort((a, b) => b.alerts - a.alerts);
const total = drones.reduce((sum, d) => sum + d.alerts, 0);
console.log();
console.log(`Alerts: ${total} (${alerted.map((d) => `${d.name} ${d.alerts}`).join(", ")})`);

const lowest = drones.reduce((low, d) => (d.battery < low.battery ? d : low));
console.log(`Lowest battery: ${lowest.name} at ${lowest.battery}%`);
console.log("JavaScript track complete!");
